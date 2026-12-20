"use client";

import { useState } from "react";
import { useLibrary } from "./library-provider";

export function LinkForm() {
  const { folders, folder, add } = useLibrary();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  return (
    <form
      className="link-form"
      onSubmit={async (event) => {
        event.preventDefault();
        if (saving) return;
        const form = event.currentTarget;
        const data = new FormData(form);
        const url = URL.parse(String(data.get("url")));
        if (!url || url.username || url.password || !["https:", "http:"].includes(url.protocol)) {
          setError("http:// 또는 https://로 시작하는 링크를 입력해 주세요.");
          return;
        }
        setSaving(true);
        setError("");
        const preview = await fetch("/api/og", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: url.href }),
          signal: AbortSignal.timeout(7000),
        }).then((response) => response.ok ? response.json() : null).catch(() => null);

        try {
          add({
            url: url.href,
            title: preview?.title || url.hostname,
            description: preview?.description,
            thumbnail: preview?.thumbnail,
            folder: String(data.get("folder")),
          });
          form.reset();
        } catch {
          setError(
            "링크를 저장하지 못했습니다. 브라우저 저장 공간과 권한을 확인해 주세요.",
          );
        } finally {
          setSaving(false);
        }
      }}
    >
      <label>
        링크
        <input
          type="url"
          disabled={saving}
          name="url"
          placeholder="https://example.com"
          required
        />
      </label>
      <label>
        폴더
        <select
          disabled={saving}
          name="folder"
          defaultValue={folder === "All" ? folders[0] : folder}
        >
          {!folders.length && <option value="All">전체 링크</option>}
          {folders.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="primary" type="submit" disabled={saving}>
        {saving ? "저장 중…" : "확인"}
      </button>
    </form>
  );
}
