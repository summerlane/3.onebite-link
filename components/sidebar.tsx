import { useRef, useState } from "react";
import Link from "next/link";
import { folderPath, type Bookmark } from "@/lib/bookmarks";

export function Sidebar({
  folders, ids, links,
  current, deleteFolder,
}: {
  folders: string[];
  ids: Record<string, string>;
  links: Bookmark[];
  current: string;
  deleteFolder: (name: string, id: string) => string | undefined;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<{ name: string; id: string }>();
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
      <dialog ref={dialog} aria-labelledby="delete-title" aria-describedby="delete-info">
        <div className="link-form">
          <h2 id="delete-title">‘{target?.name}’ 폴더를 삭제할까요?</h2>
          <div id="delete-info">폴더 안의 링크는 전체 링크에 남습니다.</div>
          {error && <p role="alert">{error}</p>}
          <div className="folder-actions">
            <button className="primary secondary" onClick={() => dialog.current?.close()}>
              취소
            </button>
            <button className="primary danger" onClick={() => {
              if (!target) return;
              const message = deleteFolder(target.name, target.id);
              if (message) setError(message);
              else dialog.current?.close();
            }}>
              삭제
            </button>
          </div>
        </div>
      </dialog>
    </nav>
  );
}
