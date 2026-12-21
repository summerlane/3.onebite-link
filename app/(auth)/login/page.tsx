import { pageMetadata } from "@/lib/metadata";
import { AuthForm } from "../auth-form";

export const metadata = pageMetadata(
  "로그인",
  "한입 링크에 로그인하고 저장한 북마크를 확인하세요.",
  "/login",
);

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
