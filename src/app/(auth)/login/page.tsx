import { Suspense } from "react";
import Link from "next/link";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main>
      <Suspense
        fallback={<p className="text-sm text-muted">Loading sign-in…</p>}
      >
        <LoginForm />
      </Suspense>
      <nav aria-label="Role sign-in pages" className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link href="/student/login" className="text-primary underline">Student</Link>
        <Link href="/staff/login" className="text-primary underline">Staff</Link>
        <Link href="/owner/login" className="text-primary underline">Owner</Link>
        <Link href="/admin/login" className="text-primary underline">Admin</Link>
      </nav>
    </main>
  );
}
