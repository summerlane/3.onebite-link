"use client";

import { useRef, useState } from "react";
import { useLibrary } from "./library-provider";

export function LinkForm() {
  const { dbFolders, canAdd, add } = useLibrary();
  const submitting = useRef(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  return (
    <form
      className="link-form"
      onSubmit={async (event) => {
        event.preventDefault();
        if (submitting.current || !canAdd) return;
        const form = event.currentTarget;
        const data = new FormData(form);
        const url = URL.parse(String(data.get("url")));
        if (!url || url.username || url.password || !["https:", "http:"].includes(url.protocol)) {
          setError("http:// 또는 https://로 시작하는 링크를 입력해 주세요.");
          return;
        }
        submitting.current = true;
        setSaving(true);
        setError("");
        const preview = await fetch("/api/og", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: url.href }),
          signal: AbortSignal.timeout(7000),
        }).then((response) => response.ok ? response.json() : null).catch(() => null);

        try {
          const folderId = data.get("folder");
          await add({
            url: url.href,
            title: preview?.title || url.hostname,
            description: preview?.description,
            thumbnail: preview?.thumbnail,
          }, folderId ? Number(folderId) : null);
          form.reset();
        } catch {
          setError(
            "링크를 저장하지 못했습니다. 다시 시도해 주세요.",
          );
        } finally {
          submitting.current = false;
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
        <select disabled={saving || !canAdd} name="folder">
          <option value="">전체 링크</option>
          {dbFolders.map(({ id, name }) => (
            <option key={id} value={id}>{name}</option>
          ))}
        </select>
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="primary" type="submit" disabled={saving || !canAdd}>
        {saving ? "저장 중…" : "확인"}
      </button>
    </form>
  );
}
