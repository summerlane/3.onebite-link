"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

function signupError(code?: string) {
  switch (code) {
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
    case "email_provider_disabled":
      return "현재 이메일 회원가입을 이용할 수 없습니다.";
    default:
      return "회원가입에 실패했습니다. 입력 내용을 확인하고 다시 시도해 주세요.";
  }
}

export function SignupForm({ children }: { children: ReactNode }) {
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
    if (password !== fields.get("confirmation")) {
      setToast({ message: "비밀번호가 일치하지 않습니다." });
      return;
    }
    if (!form.checkValidity()) {
      setToast({ message: signupError("email_address_invalid") });
      return;
    }

    setToast(null);
    setPending(true);
    try {
      const { data, error } = await createClient().auth.signUp({ email, password });
      if (!error && data.user) {
        router.replace("/");
        return;
      }
      setToast({ message: signupError(error?.code) });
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
        setComplete(["email", "password", "confirmation"].every(
          (name) => String(fields.get(name) ?? "").trim().length > 0,
        ));
      }}
      onSubmit={submit}
    >
      {children}
      <button className="primary mt-2 w-full justify-center" type="submit" disabled={!complete || pending}>
        {pending ? "가입 중…" : "회원가입"}
      </button>
      {toast && <div role="alert" className="signup-toast">{toast.message}</div>}
    </form>
  );
}
