"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, LogIn, Mail, Lock } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

type FormData = { email: string; password: string };

export default function LoginForm({ next, lang }: { next?: string; lang: Lang }) {
  const c = t(lang);
  const [serverError, setServerError] = useState("");
  const [showPw, setShowPw] = useState(false);
  const router = useRouter();

  const schema = z.object({
    email: z.string().trim().email(c.auth.errors.emailInvalid),
    password: z.string().min(1, c.auth.errors.passwordRequired),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setServerError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error ?? c.auth.errors.generic);
        return;
      }
      router.push(next || "/learn");
      router.refresh();
    } catch {
      setServerError(c.auth.errors.network);
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
    >
      {serverError && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 font-semibold"
        >
          {serverError}
        </motion.div>
      )}

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-200">{c.auth.emailLabel}</label>
        <div className="relative">
          <Mail className="absolute start-3.5 top-1/2 -translate-y-1/2 size-4.5 text-slate-500" />
          <input
            {...register("email")}
            dir="ltr"
            className={`field ps-11 text-left ${errors.email ? "field-error" : ""}`}
            placeholder="you@example.com"
            autoComplete="email"
            type="email"
          />
        </div>
        {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>}
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-200">{c.auth.passwordLabel}</label>
        <div className="relative">
          <Lock className="absolute start-3.5 top-1/2 -translate-y-1/2 size-4.5 text-slate-500" />
          <input
            {...register("password")}
            dir="ltr"
            type={showPw ? "text" : "password"}
            className={`field ps-11 pe-11 text-left ${errors.password ? "field-error" : ""}`}
            placeholder="••••••••"
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            className="absolute end-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
            aria-label={c.auth.showPassword}
          >
            {showPw ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1.5 text-xs text-rose-400">{errors.password.message}</p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full !py-3.5">
        {isSubmitting ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <>
            <LogIn className="size-5" />
            {c.auth.loginBtn}
          </>
        )}
      </button>
    </motion.form>
  );
}
