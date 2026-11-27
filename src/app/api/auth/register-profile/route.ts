import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatZodBodyError } from "@/lib/zod-api-error";

export const runtime = "nodejs";

const bodySchema = z.object({
  institutionSlug: z.string().min(1).max(120),
  fullName: z.string().min(1).max(200),
  studentId: z.string().min(1).max(100),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: formatZodBodyError(parsed.error) },
      { status: 400 },
    );
  }

  const { institutionSlug, fullName, studentId, email, password } = parsed.data;
  const normalizedEmail = email.trim().toLowerCase();
  const domain = normalizedEmail.split("@")[1];

  try {
    const admin = createAdminClient();
    const { data: institution, error: institutionError } = await admin
      .from("institutions")
      .select("id, domain_whitelist, is_active, deleted_at")
      .eq("slug", institutionSlug.trim().toLowerCase())
      .maybeSingle();

    if (institutionError) {
      return NextResponse.json({ error: institutionError.message }, { status: 500 });
    }
    if (!institution || !institution.is_active || institution.deleted_at) {
      return NextResponse.json({ error: "Institution not found" }, { status: 404 });
    }
    const allowed = (institution.domain_whitelist ?? []).some(
      (value: string) => value.replace(/^@/, "").toLowerCase() === domain,
    );
    if (!allowed) {
      return NextResponse.json(
        { error: "Email domain is not allowed for this institution" },
        { status: 403 },
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } },
    );
    const { data, error: signError } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: { data: { full_name: fullName.trim() } },
    });
    if (signError) {
      return NextResponse.json({ error: signError.message }, { status: 400 });
    }

    // Supabase can return an obfuscated user for an existing email. Never write that profile.
    if (!data.user?.identities?.length) {
      return NextResponse.json({ ok: true });
    }

    const { error: insertError } = await admin.from("profiles").insert({
      id: data.user.id,
      institution_id: institution.id,
      full_name: fullName.trim(),
      role: "student",
      student_id: studentId.trim(),
    });
    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
