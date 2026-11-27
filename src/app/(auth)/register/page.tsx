"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";

const registerSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required").max(200),
    institutionCode: z
      .string()
      .min(1, "Institution code is required")
      .regex(
        /^[a-z0-9-]+$/i,
        "Use letters, numbers, and hyphens only (institution slug)",
      ),
    studentId: z.string().min(1, "Student ID is required").max(100),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "At least 8 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      institutionCode: "",
      studentId: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    const slug = values.institutionCode.trim().toLowerCase();

    try {
      const res = await fetch("/api/auth/register-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          institutionSlug: slug,
          fullName: values.fullName.trim(),
          studentId: values.studentId.trim(),
          email: values.email.trim(),
          password: values.password,
        }),
      });
      const body = (await res.json()) as { error?: string };
      if (!res.ok) {
        toast.error(body.error || "Could not create profile");
        return;
      }
      toast.success("Check your email to confirm your account");
    } catch {
      toast.error("Could not create account");
    } finally {
      setSubmitting(false);
    }

  });

  return (
    <main>
      <h2 className="text-xl font-semibold text-text">Student registration</h2>
      <p className="mt-1 text-sm text-muted">
        Register with your institution code and campus email.
      </p>

      <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-text"
          >
            Full name
          </label>
          <input
            id="fullName"
            autoComplete="name"
            className="mt-1 w-full rounded-lg border border-muted/30 bg-background px-3 py-2 text-sm text-text outline-none ring-primary focus:ring-2"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="institutionCode"
            className="block text-sm font-medium text-text"
          >
            Institution code
          </label>
          <input
            id="institutionCode"
            placeholder="e.g. demo-college"
            className="mt-1 w-full rounded-lg border border-muted/30 bg-background px-3 py-2 text-sm text-text outline-none ring-primary focus:ring-2"
            {...register("institutionCode")}
          />
          {errors.institutionCode && (
            <p className="mt-1 text-sm text-red-600">
              {errors.institutionCode.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="studentId"
            className="block text-sm font-medium text-text"
          >
            Student ID
          </label>
          <input
            id="studentId"
            autoComplete="off"
            className="mt-1 w-full rounded-lg border border-muted/30 bg-background px-3 py-2 text-sm text-text outline-none ring-primary focus:ring-2"
            {...register("studentId")}
          />
          {errors.studentId && (
            <p className="mt-1 text-sm text-red-600">
              {errors.studentId.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-text"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="mt-1 w-full rounded-lg border border-muted/30 bg-background px-3 py-2 text-sm text-text outline-none ring-primary focus:ring-2"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-text"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className="mt-1 w-full rounded-lg border border-muted/30 bg-background px-3 py-2 text-sm text-text outline-none ring-primary focus:ring-2"
            {...register("password")}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-text"
          >
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            className="mt-1 w-full rounded-lg border border-muted/30 bg-background px-3 py-2 text-sm text-text outline-none ring-primary focus:ring-2"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {submitting ? "Creating account…" : "Register"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/student/login" className="font-medium text-primary underline">
          Sign in
        </Link>
      </p>
    </main>
  );
}
