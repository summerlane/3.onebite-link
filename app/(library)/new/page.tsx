import { LinkForm } from "@/components/link-form";
import { LibraryContent } from "@/components/library-provider";
export const metadata = { title: "새 링크 | 한입 링크" };
export default function NewLinkPage() {
  return (
    <LibraryContent>
      <h1>새 링크</h1>
      <LinkForm />
    </LibraryContent>
  );
}
