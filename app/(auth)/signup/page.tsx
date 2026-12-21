import { pageMetadata } from "@/lib/metadata";
import { AuthForm } from "../auth-form";

export const metadata = pageMetadata(
  "회원가입",
  "한입 링크에 가입하고 나만의 북마크 폴더를 만들어 보세요.",
  "/signup",
);

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
