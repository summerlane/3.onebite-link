import { notFound } from "next/navigation";
import { LinkGrid } from "@/components/link-grid";
import { folderIds } from "@/lib/bookmarks";

export function generateStaticParams() {
  return Object.values(folderIds).map((id) => ({ id }));
}

export default async function FolderPage({
  params,
}: PageProps<"/folder/[id]">) {
  const { id } = await params;
  const folder = Object.keys(folderIds).find((name) => folderIds[name] === id);
  if (id.startsWith("custom-")) return <LinkGrid custom />;
  if (!folder) notFound();
  return <LinkGrid folder={folder} />;
}
