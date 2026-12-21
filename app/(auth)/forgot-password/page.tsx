import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import { PasswordForm } from "../password-form";

export const metadata = pageMetadata(
  "비밀번호 찾기",
  "가입한 이메일로 비밀번호 재설정 링크를 받으세요.",
  "/forgot-password",
);

export default function ForgotPasswordPage() {
  return (
    <Suspense>
      <PasswordForm mode="request" />
    </Suspense>
  );
}
