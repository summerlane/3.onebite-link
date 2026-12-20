import { lookup } from "node:dns/promises";
import http from "node:http";
import https from "node:https";
import { parseDocument, DomUtils } from "htmlparser2";
import ipaddr from "ipaddr.js";

function webUrl(value: string, base?: URL) {
  const url = URL.parse(value, base);
  return url && ["http:", "https:"].includes(url.protocol) &&
    !url.username && !url.password ? url : null;
}

async function readPage(url: URL, signal: AbortSignal, redirects = 0): Promise<{html: string; base: URL}> {
  if (redirects > 4 || url.port) throw new Error("Unsupported destination");
  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  const records = await lookup(hostname, { all: true });
  const target = records.find(({ address }) => ipaddr.parse(address).range() === "unicast");
  if (!target) throw new Error("Private address");

  // Connect to the checked address while preserving the hostname for TLS.
  const client = url.protocol === "https:" ? https : http;
  const response = await new Promise<http.IncomingMessage>((resolve, reject) => {
    client.get(url, {
      agent: false,
      signal,
      family: target.family,
      lookup: (_, __, done) => done(null, target.address, target.family),
      headers: { Accept: "text/html", "User-Agent": "OnebiteLink/1.0" },
    }, resolve).on("error", reject);
  });
  const { location } = response.headers;
  if (location && [301, 302, 303, 307, 308].includes(response.statusCode ?? 0)) {
    response.destroy();
    const next = webUrl(location, url);
    if (!next) throw new Error("Invalid redirect");
    return readPage(next, signal, redirects + 1);
  }
  if (response.statusCode !== 200 || !response.headers["content-type"]?.startsWith("text/html")) {
    response.destroy();
    throw new Error("Expected HTML");
  }
  let html = "";
  response.setEncoding("utf8");
  for await (const chunk of response) {
    html += chunk;
    if (html.length >= 512_000 || /<\/head>/i.test(html.slice(-chunk.length - 7))) break;
  }
  return { html: html.slice(0, 512_000), base: url };
}

function metadata(html: string, base: URL, url: URL) {
  const nodes = parseDocument(html).children;
  const tags = new Map<string, string>();
  for (const { attribs } of DomUtils.getElementsByTagName("meta", nodes)) {
    const key = (attribs.property || attribs.name)?.toLowerCase();
    const value = attribs.content?.trim();
    if (key && value && !tags.has(key)) tags.set(key, value);
  }
  const title = tags.get("og:title") || tags.get("twitter:title") ||
    DomUtils.textContent(DomUtils.getElementsByTagName("title", nodes)).trim() || url.hostname;
  const description = tags.get("og:description") || tags.get("description") || tags.get("twitter:description") || "";
  const image = tags.get("og:image") || tags.get("og:image:url") || tags.get("twitter:image");
  return {
    url: url.href,
    title: title.slice(0, 512),
    description: description.slice(0, 2000),
    thumbnail: image && image.length <= 8192 ? webUrl(image, base)?.href : undefined,
  };
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const url = typeof body?.url === "string" && webUrl(body.url);
  if (!url) return Response.json({ error: "잘못된 링크입니다." }, { status: 400 });
  try {
    const signal = AbortSignal.timeout(5000);
    const { html, base } = await readPage(url, signal);
    return Response.json(metadata(html, base, url));
  } catch {
    return Response.json({ error: "페이지 정보를 가져올 수 없습니다." }, { status: 502 });
  }
}
