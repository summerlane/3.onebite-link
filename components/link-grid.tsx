"use client";
import { useRef, useState } from "react";
import type { Bookmark } from "@/lib/bookmarks";
import { useLibrary } from "@/components/library-provider";
import { LinkCard } from "@/components/link-card";
export function LinkGrid({ folder: initial = "All", custom }: { folder?: string; custom?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<Bookmark | null>(null);
  const [error, setError] = useState("");
  const { remove, foldersReady, folder: current, links, oldest, setOldest } = useLibrary();
  if (custom && !foldersReady) return <p>폴더를 불러오는 중입니다.</p>;
  if ((custom || initial !== "All") && current === "All") {
    return <p>이 브라우저에서 폴더를 찾을 수 없습니다.</p>;
  }
  const folder = custom || initial !== "All" ? current : initial;
  const visible = links.filter(
    (link) => folder === "All" || link.folder === folder,
  );
  if (oldest) visible.reverse();
  return (
    <>
      <section>
        <h1>
          {folder === "All" ? "전체 링크" : folder}{" "}
          <span>{visible.length}</span>
        </h1>
        <button onClick={() => setOldest(!oldest)}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M3 6H21M3 12H15M3 18H9" />
          </svg>
          {oldest ? "오래된순" : "최신순"}
        </button>
      </section>
      <div className="cards">
        {visible.map((link, i) => (
          <div className="link-card" key={link.url + i}>
            <LinkCard link={link} />
            <button
              className="delete-link"
              aria-label={link.title + " 링크 삭제"}
              aria-haspopup="dialog"
              onClick={() => {
                setTarget(link);
                setError("");
                dialog.current?.showModal();
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby="delete-link-title" aria-describedby="delete-link-info">
        <div className="link-form">
          <h2 id="delete-link-title">링크를 삭제할까요?</h2>
          <div id="delete-link-info">{target?.title}</div>
          {error && <p role="alert">{error}</p>}
          <div className="folder-actions">
            <button className="primary secondary" onClick={() => dialog.current?.close()}>
              취소
            </button>
            <button className="primary danger" onClick={() => {
              if (!target) return;
              const message = remove(target);
              if (message) setError(message);
              else dialog.current?.close();
            }}>
              삭제
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
