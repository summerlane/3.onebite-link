"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LogoIcon } from "@/components/logo-icon";
import { createClient } from "@/utils/supabase/client";

type Props = { mode: "request" } | { mode: "reset"; userId: string };

export function PasswordForm(props: Props) {
  const request = props.mode === "request";
  const params = useSearchParams();
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState(
    request && params.has("expired")
      ? "링크가 만료되었거나 유효하지 않습니다. 새 링크를 요청해 주세요."
      : "",
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      const { auth } = createClient();
      if (props.mode === "request") {
        const email = String(fields.get("email")).trim();
        const { error } = await auth.resetPasswordForEmail(email, {
          redirectTo: new URL("/reset-password/callback", window.location.origin).href,
        });
        if (error) {
          setMessage(error.status === 429
            ? "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요."
            : "메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.");
          return;
        }
        setSent(true);
        return;
      }

      const password = String(fields.get("password"));
      if (password !== fields.get("confirmation")) {
        setMessage("비밀번호가 일치하지 않습니다.");
        return;
      }
      const { data } = await auth.getClaims();
      if (data?.claims.sub !== props.userId) {
        window.location.replace("/forgot-password?expired=1");
        return;
      }
      const { error } = await auth.updateUser({ password });
      if (!error) {
        window.location.replace("/");
        return;
      }
      if (error.code === "same_password") {
        setMessage("기존 비밀번호와 다른 비밀번호를 입력해 주세요.");
      } else if (error.code === "weak_password") {
        setMessage("더 길고 복잡한 비밀번호를 입력해 주세요.");
      } else {
        setMessage("비밀번호를 변경하지 못했습니다. 새 링크를 요청해 주세요.");
      }
    } catch {
      setMessage("서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center">
      <div className="link-form auth-card">
        <h1 className="mb-2 justify-center">
          <LogoIcon />
          {request ? "비밀번호 찾기" : "비밀번호 재설정"}
        </h1>
        {sent ? (
          <div role="status" className="text-center text-sm">
            가입한 이메일이라면 재설정 링크가 발송됩니다.
            <br />이 브라우저에서 메일의 링크를 열어 주세요.
          </div>
        ) : (
          <form className="grid gap-4" onSubmit={submit} method="post">
            {request ? (
              <label>
                이메일
                <input name="email" type="email" required autoComplete="email" placeholder="가입한 이메일을 입력하세요" />
              </label>
            ) : (
              <>
                <label>
                  새 비밀번호
                  <input name="password" type="password" required autoComplete="new-password" placeholder="새 비밀번호를 입력하세요" />
                </label>
                <label>
                  새 비밀번호 확인
                  <input name="confirmation" type="password" required autoComplete="new-password" placeholder="새 비밀번호를 다시 입력하세요" />
                </label>
              </>
            )}
            {message && <div role="alert" className="text-sm text-red-700">{message}</div>}
            <button className="primary mt-2 w-full justify-center" disabled={pending} type="submit">
              {pending ? "처리 중…" : request ? "비밀번호 재설정 링크 발송" : "비밀번호 변경"}
            </button>
          </form>
        )}
        {sent && (
          <button className="auth-link justify-center text-sm font-bold" onClick={() => setSent(false)}>
            메일 다시 보내기
          </button>
        )}
        <Link className="auth-link text-center text-sm font-bold" href={request ? "/login" : "/forgot-password"}>
          {request ? "로그인으로 돌아가기" : "새 링크 요청하기"}
        </Link>
      </div>
    </main>
  );
}
