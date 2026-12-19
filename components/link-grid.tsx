"use client";
import { useLibrary } from "@/components/library-provider";
import { LinkCard } from "@/components/link-card";
export function LinkGrid({ folder = "All" }: { folder?: string }) {
  const { links, oldest, setOldest } = useLibrary();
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
