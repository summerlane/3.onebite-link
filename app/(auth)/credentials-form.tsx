"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

function authError(signup: boolean, code?: string) {
  switch (code) {
    case "invalid_credentials":
      return "이메일 또는 비밀번호가 올바르지 않습니다.";
    case "email_not_confirmed":
      return "이메일 인증을 완료한 후 로그인해 주세요.";
    case "email_exists":
    case "user_already_exists":
      return "이미 가입된 이메일입니다.";
    case "email_address_invalid":
      return "올바른 이메일 주소를 입력해 주세요.";
    case "weak_password":
      return "비밀번호가 너무 약합니다. 더 길고 복잡하게 설정해 주세요.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.";
    case "signup_disabled":
      return "현재 회원가입을 이용할 수 없습니다.";
    case "email_provider_disabled":
      if (!signup) return "현재 이메일 로그인을 이용할 수 없습니다.";
      return "현재 이메일 회원가입을 이용할 수 없습니다.";
    default:
      if (!signup) return "로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.";
      return "회원가입에 실패했습니다. 입력 내용을 확인하고 다시 시도해 주세요.";
  }
}

export function CredentialsForm({ mode, children }: {
  mode: "login" | "signup";
  children: ReactNode;
}) {
  const signup = mode === "signup";
  const requiredFields = signup ? ["email", "password", "confirmation"] : ["email", "password"];
  const title = signup ? "회원가입" : "로그인";
  const router = useRouter();
  const [complete, setComplete] = useState(false);
  const [pending, setPending] = useState(false);
  const [toast, setToast] = useState<{ message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!complete || pending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const email = String(fields.get("email")).trim();
    const password = String(fields.get("password"));
    if (signup && password !== fields.get("confirmation")) {
      setToast({ message: "비밀번호가 일치하지 않습니다." });
      return;
    }
    if (!form.checkValidity()) {
      setToast({ message: authError(signup, "email_address_invalid") });
      return;
    }

    setToast(null);
    setPending(true);
    try {
      const { auth } = createClient();
      const { data, error } = signup
        ? await auth.signUp({ email, password })
        : await auth.signInWithPassword({ email, password });
      if (!error && data.user) {
        router.replace("/");
        return;
      }
      setToast({ message: authError(signup, error?.code) });
    } catch {
      setToast({ message: "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요." });
    }
    setPending(false);
  }

  return (
    <form
      className="grid gap-4"
      noValidate
      onChange={(event) => {
        const fields = new FormData(event.currentTarget);
        setComplete(requiredFields.every(
          (name) => String(fields.get(name) ?? "").trim().length > 0,
        ));
      }}
      onSubmit={submit}
    >
      {children}
      <button className="primary mt-2 w-full justify-center" type="submit" disabled={!complete || pending}>
        {pending ? `${title} 중…` : title}
      </button>
      {toast && <div role="alert" className="auth-toast">{toast.message}</div>}
    </form>
  );
}
