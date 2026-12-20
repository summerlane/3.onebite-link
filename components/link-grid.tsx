"use client";
import { useEffect, useRef, useState } from "react";
import type { Bookmark } from "@/lib/bookmarks";
import { useLibrary } from "@/components/library-provider";
import { LinkCard } from "@/components/link-card";
export function LinkGrid({ folder: initial = "All", custom }: { folder?: string; custom?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<Bookmark | null>(null);
  const [error, setError] = useState("");
  const editDialog = useRef<HTMLDialogElement>(null);
  const [editing, setEditing] = useState<Bookmark | null>(null);
  const [saving, setSaving] = useState(false);
  const { edit, folders, dbFolders, canAdd, remove, foldersReady, folder: current, links, oldest, setOldest } = useLibrary();
  useEffect(() => {
    if (editing) editDialog.current?.showModal();
  }, [editing]);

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
          <div className="link-card" key={link.id ?? link.url + i}>
            <LinkCard link={link} />
            <button
              className="edit-link"
              disabled={link.id !== undefined && !canAdd}
              aria-label={link.title + " 링크 수정"}
              aria-haspopup="dialog"
              onClick={() => {
                setEditing(link);
                setError("");
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="m15 5 4 4M3 21l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L4 16Z" />
              </svg>
            </button>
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
      <dialog ref={editDialog} aria-labelledby="edit-link-title" onClose={() => setEditing(null)}
        onCancel={(event) => { if (saving) event.preventDefault(); }}>
        {editing && (
          <form className="link-form" onSubmit={async (event) => {
            event.preventDefault();
            if (saving) return;
            const data = new FormData(event.currentTarget);
            setSaving(true);
            const message = await edit(editing, {
              folder: String(data.get("folder")),
              title: String(data.get("title")),
              description: String(data.get("description")),
            });
            setSaving(false);
            if (message) setError(message);
            else editDialog.current?.close();
          }}>
            <h2 id="edit-link-title">링크 수정</h2>
            <label>
              폴더
              <select name="folder" disabled={saving} defaultValue={editing.id === undefined ? editing.folder : editing.folderId ?? "All"}>
                <option value="All">전체 링크</option>
                {editing.id === undefined
                  ? folders.map((name) => <option key={name}>{name}</option>)
                  : dbFolders.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>
            <label>
              제목
              <input disabled={saving} name="title" defaultValue={editing.title} required />
            </label>
            <label>
              설명
              <textarea disabled={saving} name="description" rows={4} defaultValue={editing.description ?? ""} />
            </label>
            {error && <p role="alert">{error}</p>}
            <div className="folder-actions">
              <button disabled={saving} type="button" className="primary secondary" onClick={() => editDialog.current?.close()}>
                취소
              </button>
              <button disabled={saving} type="submit" className="primary">{saving ? "저장 중…" : "저장"}</button>
            </div>
          </form>
        )}
      </dialog>
      <dialog ref={dialog} aria-labelledby="delete-link-title" aria-describedby="delete-link-info"
        onCancel={(event) => { if (saving) event.preventDefault(); }}>
        <div className="link-form">
          <h2 id="delete-link-title">링크를 삭제할까요?</h2>
          <div id="delete-link-info">{target?.title}</div>
          {error && <p role="alert">{error}</p>}
          <div className="folder-actions">
            <button disabled={saving} className="primary secondary" onClick={() => dialog.current?.close()}>
              취소
            </button>
            <button disabled={saving} className="primary danger" onClick={async () => {
              if (!target || saving) return;
              setSaving(true);
              const message = await remove(target);
              setSaving(false);
              if (message) setError(message);
              else dialog.current?.close();
            }}>
              {saving ? "삭제 중…" : "삭제"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
