import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (code) {
    const { auth } = createClient(await cookies());
    const { data, error } = await auth.exchangeCodeForSession(code);
    if (!error && data.session) {
      return NextResponse.redirect(new URL("/reset-password", request.url));
    }
  }
  return NextResponse.redirect(new URL("/forgot-password?expired=1", request.url));
}
