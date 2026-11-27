"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { dashboardPathForRole } from "@/lib/auth/role-routes";
import { createClient } from "@/lib/supabase/client";
import type { LoginAudience } from "./login/login-form";

const allowedRoles: Record<Exclude<LoginAudience, "student">, string[]> = {
  staff: ["canteen_staff"],
  owner: ["canteen_owner"],
  admin: ["institution_admin", "super_admin"],
};

export function InvitationRegistration({
  audience,
}: {
  audience: Exclude<LoginAudience, "student">;
}) {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .maybeSingle();
        setRole(profile?.role ?? null);
      }
      setLoading(false);
    })();
  }, []);

  async function activate(event: React.FormEvent) {
    event.preventDefault();
    if (password.length < 8) {
      toast.error("Password must have at least 8 characters");
      return;
    }
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    setSubmitting(true);
    const { error } = await createClient().auth.updateUser({ password });
    if (error) {
      toast.error(error.message);
      setSubmitting(false);
      return;
    }
    toast.success("Account ready");
    router.push(dashboardPathForRole(role));
    router.refresh();
  }

  const label = audience[0]!.toUpperCase() + audience.slice(1);
  return (
    <main>
      <h2 className="text-xl font-semibold text-text">{label} registration</h2>
      {loading ? (
        <p className="mt-4 text-sm text-muted">Checking invitation…</p>
      ) : !allowedRoles[audience].includes(role ?? "") ? (
        <p className="mt-4 text-sm text-muted">
          Open your {audience} invitation link to activate your account. If you
          have no invitation, contact your institution administrator.
        </p>
      ) : (
        <form onSubmit={(event) => void activate(event)} className="mt-6 space-y-4">
          <label className="block text-sm text-text">
            Password
            <input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full rounded-lg border border-muted/30 bg-background px-3 py-2 text-sm text-text" />
          </label>
          <label className="block text-sm text-text">
            Confirm password
            <input type="password" autoComplete="new-password" required value={confirm} onChange={(event) => setConfirm(event.target.value)} className="mt-1 w-full rounded-lg border border-muted/30 bg-background px-3 py-2 text-sm text-text" />
          </label>
          <button type="submit" disabled={submitting} className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white disabled:opacity-60">
            {submitting ? "Activating…" : "Activate account"}
          </button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-muted">
        Already activated? <Link href={`/${audience}/login`} className="font-medium text-primary underline">Sign in</Link>
      </p>
    </main>
  );
}
