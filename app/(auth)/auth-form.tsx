import { KakaoLogin } from "./kakao-login";
import { CredentialsForm } from "./credentials-form";
import Link from "next/link";
import { LogoIcon } from "@/components/logo-icon";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";
  const title = signup ? "회원가입" : "로그인";

  const fields = (
    <>
      <label>
        이메일
        <input name="email" type="email" required autoComplete="email" placeholder="이메일을 입력하세요" />
      </label>
      <label>
        비밀번호
        <input
          name="password"
          required
          type="password"
          autoComplete={signup ? "new-password" : "current-password"}
          placeholder="비밀번호를 입력하세요"
        />
      </label>
      {signup && (
        <label>
          비밀번호 확인
          <input name="confirmation" required type="password" autoComplete="new-password" placeholder="비밀번호를 다시 입력하세요" />
        </label>
      )}
    </>
  );

  return (
    <main className="grid min-h-dvh place-items-center">
      <div className="link-form auth-card">
        <h1 className="mb-2 justify-center">
          <LogoIcon />
          한입 링크
          <span className="sr-only">{title}</span>
        </h1>
        <CredentialsForm mode={mode}>{fields}</CredentialsForm>
        {signup && (
          <Link href="/privacy" target="_blank" rel="noopener" className="privacy-link">
            개인정보 처리방침<span className="sr-only"> (새 탭에서 열기)</span>
          </Link>
        )}
        {!signup && <KakaoLogin />}
        {!signup && (
          <Link className="auth-link text-center text-sm font-bold" href="/forgot-password">
            비밀번호 찾기
          </Link>
        )}
        <div className="text-center text-sm text-neutral-600">
          {signup ? "이미 계정이 있으신가요?" : "아직 계정이 없으신가요?"}{" "}
          <Link className="auth-link font-bold" href={signup ? "/login" : "/signup"}>
            {signup ? "로그인" : "회원가입"}
          </Link>
        </div>
      </div>
    </main>
  );
}
