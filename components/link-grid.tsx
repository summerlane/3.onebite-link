"use client";
import { useLibrary } from "@/components/library-provider";
import { LinkCard } from "@/components/link-card";
export function LinkGrid({ folder: initial = "All", custom }: { folder?: string; custom?: boolean }) {
  const { foldersReady, folder: current, links, oldest, setOldest } = useLibrary();
  if (custom && !foldersReady) return <p>폴더를 불러오는 중입니다.</p>;
  if ((custom && current === "All") || (initial !== "All" && current !== initial)) {
    return <p>이 브라우저에서 폴더를 찾을 수 없습니다.</p>;
  }
  const folder = custom ? current : initial;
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
          <LinkCard key={link.url + i} link={link} />
        ))}
      </div>
    </>
  );
}
