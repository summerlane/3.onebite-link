import Link from "next/link";
import { folderPath, type Bookmark } from "@/lib/bookmarks";

export function Sidebar({
  folders, ids, links,
  current,
}: {
  folders: string[];
  ids: Record<string, string>;
  links: Bookmark[];
  current: string;
}) {
  function item(name: string, index: number) {
    const all = name === "All";
    return (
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
  }
  return (
    <nav aria-label="링크 폴더">
      {item("All", -1)}
      <h2>폴더</h2>
      {folders.map(item)}
    </nav>
  );
}
