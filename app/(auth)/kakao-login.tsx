"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/utils/supabase/client";

function CallbackError() {
  const params = useSearchParams();
  return params.get("error") === "kakao" ? (
    <p role="alert" className="text-center text-sm text-red-700">
      카카오 로그인을 완료하지 못했습니다. 다시 시도해 주세요.
    </p>
  ) : null;
}

export function KakaoLogin() {
  const [status, setStatus] = useState<"idle" | "pending" | "failed">("idle");

  async function login() {
    setStatus("pending");
    try {
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "kakao",
        options: { redirectTo: new URL("/auth/callback", window.location.origin).href },
      });
      if (error) throw error;
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        className="w-full disabled:cursor-wait disabled:opacity-60"
        disabled={status === "pending"}
        onClick={login}
      >
        <Image
          src="/kakao_login_large_wide.png"
          width={600}
          height={90}
          unoptimized
          className="h-auto w-full"
          alt="카카오 로그인"
        />
      </button>
      {status === "failed" && (
        <p role="alert" className="text-center text-sm text-red-700">
          카카오 로그인에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.
        </p>
      )}
      {status === "idle" && <Suspense><CallbackError /></Suspense>}
    </>
  );
}
