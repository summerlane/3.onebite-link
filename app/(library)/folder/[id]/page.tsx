import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LinkGrid } from "@/components/link-grid";
import { LibraryContent } from "@/components/library-provider";

export default function FolderPage(props: PageProps<"/folder/[id]">) {
  return (
    <Suspense fallback={<p>폴더를 불러오는 중입니다.</p>}>
      <FolderLinks {...props} />
    </Suspense>
  );
}

async function FolderLinks({ params }: PageProps<"/folder/[id]">) {
  const { id } = await params;
  if (!id.startsWith("custom-")) notFound();
  return (
    <LibraryContent>
      <LinkGrid custom />
    </LibraryContent>
  );
}
