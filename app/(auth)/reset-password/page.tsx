import { pageMetadata } from "@/lib/metadata";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/utils/supabase/server";
import { PasswordForm } from "../password-form";

export const metadata = pageMetadata(
  "비밀번호 재설정",
  "한입 링크 계정에 사용할 새 비밀번호를 설정하세요.",
  "/reset-password",
);

async function ResetForm() {
  const { auth } = createClient(await cookies());
  const { data } = await auth.getClaims();
  if (!data?.claims.sub) redirect("/forgot-password?expired=1");
  return <PasswordForm mode="reset" userId={data.claims.sub} />;
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetForm />
    </Suspense>
  );
}
