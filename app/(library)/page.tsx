import { pageMetadata } from "@/lib/metadata";
import { LinkGrid } from "@/components/link-grid";
import { LibraryContent } from "@/components/library-provider";

export const metadata = pageMetadata(
  "전체 링크",
  "저장한 링크를 한곳에서 확인하고 폴더별로 정리하세요.",
  "/",
);

export default function Home() {
  return (
    <LibraryContent>
      <LinkGrid />
    </LibraryContent>
  );
}
