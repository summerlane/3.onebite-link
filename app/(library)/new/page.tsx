import { pageMetadata } from "@/lib/metadata";
import { LinkForm } from "@/components/link-form";
import { LibraryContent } from "@/components/library-provider";

export const metadata = pageMetadata(
  "새 링크",
  "다시 보고 싶은 웹페이지의 주소를 입력하고 원하는 폴더에 저장하세요.",
  "/new",
);

export default function NewLinkPage() {
  return (
    <LibraryContent>
      <h1>새 링크</h1>
      <LinkForm />
    </LibraryContent>
  );
}
