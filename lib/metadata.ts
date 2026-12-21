import type { Metadata } from "next";

const siteName = "한입 링크";
const thumbnail = {
  url: "/thumbnail.png",
  width: 2400,
  height: 1260,
  alt: siteName,
};

export function pageMetadata(name: string, description: string, path?: string): Metadata {
  const title = `${name} | ${siteName}`;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName,
      title,
      description,
      url: path,
      images: [thumbnail],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [thumbnail],
    },
  };
}
