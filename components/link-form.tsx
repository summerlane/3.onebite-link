"use client";

import { useState } from "react";
import { useLibrary } from "./library-provider";

export function LinkForm() {
  const { folders, folder, add } = useLibrary();
  const [error, setError] = useState("");
  return (
    <form
      className="link-form"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const url = URL.parse(String(data.get("url")));
        if (!url || !["https:", "http:"].includes(url.protocol)) {
          setError("http:// 또는 https://로 시작하는 링크를 입력해 주세요.");
          return;
        }
        try {
          add({
            url: url.href,
            title: url.hostname,
            folder: String(data.get("folder")),
          });
          event.currentTarget.reset();
          setError("");
        } catch {
          setError(
            "링크를 저장하지 못했습니다. 브라우저 저장 공간과 권한을 확인해 주세요.",
          );
        }
      }}
    >
      <label>
        링크
        <input
          type="url"
          name="url"
          placeholder="https://example.com"
          required
        />
      </label>
      <label>
        폴더
        <select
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
      <button className="primary" type="submit">
        저장
      </button>
    </form>
  );
}
