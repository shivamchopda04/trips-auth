"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { loginSchema, type LoginInput } from "@/lib/schemas";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const from = params.get("from") || "/my-trips"; // remembered page
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginInput) {
    setServerError("");
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) return setServerError(data.error ?? "Login failed");
    router.push(`/mfa?from=${encodeURIComponent(from)}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" autoComplete="email" {...register("email")} />
      {errors.email && <div className="err">{errors.email.message}</div>}

      <label htmlFor="password">Password</label>
      <input id="password" type="password" autoComplete="current-password" {...register("password")} />
      {errors.password && <div className="err">{errors.password.message}</div>}

      {serverError && <div className="err" role="alert">{serverError}</div>}
      <p><button type="submit" disabled={isSubmitting}>{isSubmitting ? "Signing in..." : "Sign in"}</button></p>
    </form>
  );
}
