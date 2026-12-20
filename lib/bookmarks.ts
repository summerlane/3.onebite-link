export const folderIds: Record<string, string> = {
  디자인: "1",
  개발: "2",
  생산성: "3",
  영감: "4",
  읽을거리: "5",
};
export const folders = Object.keys(folderIds);
export function folderPath(name: string, ids: Record<string, string>) {
  return name === "All" ? "/" : "/folder/" + ids[name];
}
export type Bookmark = {
  id?: number;
  folderId?: number | null;
  title: string;
  url: string;
  folder: string;
  brand?: string;
  description?: string;
  thumbnail?: string;
};

export const examples: Bookmark[] = [
  ["Figma", "Figma – The collaborative interface design tool", "figma.com", 0],
  ["Next.js", "Next.js – The React Framework for the Web", "nextjs.org", 1],
  ["Linear", "Linear – Plan and build products", "linear.app", 2],
  [
    "Tailwind CSS",
    "Tailwind CSS – Rapidly build modern websites",
    "tailwindcss.com",
    1,
  ],
  ["Notion", "Notion – Your connected workspace", "notion.com", 2],
  [
    "Dribbble",
    "Dribbble – Discover the world’s top designers",
    "dribbble.com",
    3,
  ],
  ["Vercel", "Vercel – Build and deploy on the AI Cloud", "vercel.com", 1],
  [
    "React",
    "React – The library for web and native user interfaces",
    "react.dev",
    1,
  ],
  ["Medium", "Medium – Where good ideas find you", "medium.com", 4],
].map(([brand, title, domain, index]) => ({
  brand: String(brand),
  title: String(title),
  url: "https://" + domain,
  folder: folders[Number(index)],
}));
