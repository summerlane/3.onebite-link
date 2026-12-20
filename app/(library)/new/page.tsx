import { LinkForm } from "@/components/link-form";
export const metadata = { title: "새 링크 | 한입 링크" };
export default function NewLinkPage() {
  return (
    <>
      <h1>새 링크</h1>
      <LinkForm />
    </>
  );
}
