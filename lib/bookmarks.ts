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
