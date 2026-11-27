import { Suspense } from "react";
import { LoginForm } from "../../login/login-form";

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading sign-in…</p>}>
      <LoginForm audience="student" />
    </Suspense>
  );
}
