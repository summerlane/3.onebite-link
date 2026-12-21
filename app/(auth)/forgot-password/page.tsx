import { Suspense } from "react";
import { PasswordForm } from "../password-form";

export const metadata = { title: "비밀번호 찾기 | 한입 링크" };

export default function ForgotPasswordPage() {
  return (
    <Suspense>
      <PasswordForm mode="request" />
    </Suspense>
  );
}
