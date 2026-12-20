import { AuthForm } from "../auth-form";

export const metadata = { title: "로그인 | 한입 링크" };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
