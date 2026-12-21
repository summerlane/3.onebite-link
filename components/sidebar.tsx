import { useRef, useState } from "react";
import Link from "next/link";
import { folderPath, type Bookmark } from "@/lib/bookmarks";
import { createClient } from "@/utils/supabase/client";

function LogoutButton() {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function logout() {
    setPending(true);
    setFailed(false);
    try {
      const { error } = await createClient().auth.signOut({ scope: "local" });
      if (error) throw error;
      window.location.replace("/login");
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <div className="logout">
      {failed && <p role="alert">로그아웃에 실패했습니다. 다시 시도해 주세요.</p>}
      <button type="button" className="primary secondary" disabled={pending} onClick={logout}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M10 3H4v18h6M9 12h12m-5-5 5 5-5 5" />
        </svg>
        {pending ? "로그아웃 중…" : "로그아웃"}
      </button>
      <Link href="/privacy" className="privacy-link">
        개인정보 처리방침
      </Link>
    </div>
  );
}

export function Sidebar({
  folders, ids, links,
  current, updateFolder,
}: {
  folders: string[];
  ids: Record<string, string>;
  links: Bookmark[];
  current: string;
  updateFolder: (name: string, id: string, newName?: string) => Promise<string | undefined>;
}) {
  const editDialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<{ name: string; id: string }>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function item(name: string, index: number) {
    const all = name === "All";
    const link = (
      <Link
        key={name}
        aria-current={current === name ? "page" : undefined}
        href={folderPath(name, ids)}
      >
        <svg viewBox="0 0 24 24" aria-hidden>
          {all ? (
            [3, 14].flatMap((x) =>
              [3, 14].map((y) => (
                <rect
                  key={x + "-" + y}
                  x={x}
                  y={y}
                  width="7"
                  height="7"
                  rx="1.6"
                />
              )),
            )
          ) : (
            <path
              fill={
                ["#a18afb", "#6faafa", "#ffbc59", "#fa8ead", "#56c8aa"][index % 5]
              }
              stroke="none"
              d="M1 6Q1 3 4 3H9L12 6H20Q23 6 23 9V18Q23 21 20 21H4Q1 21 1 18Z"
            />
          )}
        </svg>
        {all ? "전체 링크" : name}
        <span>
          {all
            ? links.length
            : links.filter((link) => link.folder === name).length}
        </span>
      </Link>
    );
    if (all) return link;
    return (
      <div className="folder-row" key={ids[name]}>
        {link}
        <button
          type="button"
          className="edit-folder"
          aria-label={name + " 폴더 이름 수정"}
          aria-haspopup="dialog"
          onClick={() => {
            setTarget({ name, id: ids[name] });
            setError("");
            if (input.current) input.current.value = name;
            editDialog.current?.showModal();
            input.current?.select();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M15 5l4 4M3 21l5-1L21 7a2.83 2.83 0 0 0-4-4L4 16Z" />
          </svg>
        </button>
        <button
          type="button"
          aria-label={name + " 폴더 삭제"}
          aria-haspopup="dialog"
          onClick={() => {
            setTarget({ name, id: ids[name] });
            setError("");
            dialog.current?.showModal();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
          </svg>
        </button>
      </div>
    );
  }
  return (
    <nav aria-label="링크 폴더">
      {item("All", -1)}
      <h2>폴더</h2>
      {folders.map(item)}
      <dialog ref={editDialog} aria-labelledby="edit-title" onCancel={(event) => { if (saving) event.preventDefault(); }}>
        <form
          className="link-form"
          onSubmit={async (event) => {
            event.preventDefault();
            if (saving || !target || !input.current) return;
            setSaving(true);
            const message = await updateFolder(target.name, target.id, input.current.value);
            setSaving(false);
            if (message) setError(message);
            else editDialog.current?.close();
          }}
        >
          <h2 id="edit-title">폴더 이름 수정</h2>
          <label>
            폴더 이름
            <input disabled={saving} ref={input} required onChange={() => setError("")} />
          </label>
          {error && <p role="alert">{error}</p>}
          <div className="folder-actions">
            <button disabled={saving} type="button" className="primary secondary" onClick={() => editDialog.current?.close()}>
              취소
            </button>
            <button className="primary" type="submit" disabled={saving}>{saving ? "저장 중…" : "저장"}</button>
          </div>
        </form>
      </dialog>
      <dialog ref={dialog} aria-labelledby="delete-title" aria-describedby="delete-info"
        onCancel={(event) => { if (saving) event.preventDefault(); }}>
        <div className="link-form">
          <h2 id="delete-title">‘{target?.name}’ 폴더를 삭제할까요?</h2>
          <div id="delete-info">폴더 안의 링크는 전체 링크에 남습니다.</div>
          {error && <p role="alert">{error}</p>}
          <div className="folder-actions">
            <button disabled={saving} className="primary secondary" onClick={() => dialog.current?.close()}>
              취소
            </button>
            <button disabled={saving} className="primary danger" onClick={async () => {
              if (!target || saving) return;
              setSaving(true);
              const message = await updateFolder(target.name, target.id);
              setSaving(false);
              if (message) setError(message);
              else dialog.current?.close();
            }}>
              {saving ? "삭제 중…" : "삭제"}
            </button>
          </div>
        </div>
      </dialog>
      <LogoutButton />
    </nav>
  );
}
