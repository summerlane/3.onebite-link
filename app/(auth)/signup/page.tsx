import { AuthForm } from "../auth-form";

export const metadata = { title: "회원가입 | 한입 링크" };

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
