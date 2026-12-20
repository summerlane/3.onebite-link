import Link from "next/link";
import { useRef, useState } from "react";

export function Header({ addFolder, ready }: {
  addFolder: (name: string) => Promise<string | undefined>;
  ready: boolean;
}) {
  const submitting = useRef(false);
  const [saving, setSaving] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  return (
    <header>
      <Link href="/">
        <strong>
          <svg viewBox="0 0 32 32" aria-hidden>
            <path fill="#2ac1bc" d="M3 8Q3 2 9 2H23Q29 2 29 8V28Q29 31 26 30L16 25L6 30Q3 31 3 28Z" />
            <g fill="#153937">
              <circle cx="11" cy="12" r="1.6" />
              <circle cx="21" cy="12" r="1.6" />
            </g>
            <path d="M12 17Q16 22 20 17" fill="none" stroke="#153937" strokeWidth="2" strokeLinecap="round" />
            <circle cx="27" cy="5" r="4.5" fill="#ffd600" />
          </svg>
          한입 링크
        </strong>
      </Link>
      <button className="primary secondary" type="button" aria-haspopup="dialog" disabled={!ready || saving}
        onClick={() => dialog.current?.showModal()}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M3 5h7l2 3h9v12H3ZM12 11v6m-3-3h6" />
        </svg>
        새 폴더
      </button>
      <dialog ref={dialog} aria-labelledby="folder-title" onClose={(event) => {
        event.currentTarget.querySelector("form")?.reset();
        setError("");
      }}>
        <form className="link-form" onSubmit={async (event) => {
          event.preventDefault();
          const name = String(new FormData(event.currentTarget).get("name")).trim();
          if (submitting.current) return;
          if (!name) return setError("폴더 이름을 입력해 주세요.");
          submitting.current = true;
          setSaving(true);
          const message = await addFolder(name);
          submitting.current = false;
          setSaving(false);
          if (message && dialog.current?.open) setError(message);
          else dialog.current?.close();
        }}>
          <h2 id="folder-title">새 폴더</h2>
          <label>
            폴더 이름
            <input disabled={saving} name="name" placeholder="폴더 이름을 입력하세요" required onChange={() => setError("")} />
          </label>
          {error && <p role="alert">{error}</p>}
          <div className="folder-actions">
            <button className="primary secondary" type="button" onClick={() => dialog.current?.close()}>취소</button>
            <button className="primary" type="submit" disabled={saving}>{saving ? "저장 중…" : "저장"}</button>
          </div>
        </form>
      </dialog>
      <Link className="primary" href="/new">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M12 4V20M4 12H20" />
        </svg>
        새 링크
      </Link>
    </header>
  );
}
