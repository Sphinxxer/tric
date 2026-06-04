import { Suspense } from "react";
import LoginForm from "@/components/account/LoginForm";

export const metadata = {
  title: "Login | TRIC Sports Academy",
};

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
