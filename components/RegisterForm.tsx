"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, UserPlus, Mail, Lock, User2 } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

type FormData = { name: string; email: string; password: string };

function strengthOf(pw: string, lang: Lang): { score: number; label: string; color: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const colors = ["", "bg-rose-500", "bg-orange-500", "bg-amber-400", "bg-emerald-400", "bg-emerald-500"];
  return { score, label: t(lang).auth.strength[score], color: colors[score] };
}

export default function RegisterForm({ next, lang }: { next?: string; lang: Lang }) {
  const c = t(lang);
  const [serverError, setServerError] = useState("");
  const [showPw, setShowPw] = useState(false);
  const router = useRouter();

  const schema = z.object({
    name: z.string().trim().min(2, c.auth.errors.nameMin).max(60, c.auth.errors.nameMax),
    email: z.string().trim().email(c.auth.errors.emailInvalid),
    password: z.string().min(8, c.auth.errors.passwordMin),
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const pw = watch("password") ?? "";
  const s = strengthOf(pw, lang);

  async function onSubmit(data: FormData) {
    setServerError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error ?? c.auth.errors.generic);
        return;
      }
      // New users get a short guided welcome (theme + language + start)
      router.push(next || "/welcome");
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
        <label className="mb-2 block text-sm font-bold text-slate-200">{c.auth.nameLabel}</label>
        <div className="relative">
          <User2 className="absolute start-3.5 top-1/2 -translate-y-1/2 size-4.5 text-slate-500" />
          <input
            {...register("name")}
            className={`field ps-11 ${errors.name ? "field-error" : ""}`}
            placeholder={c.auth.namePlaceholder}
            autoComplete="name"
          />
        </div>
        {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name.message}</p>}
      </div>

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
            placeholder="********"
            autoComplete="new-password"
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
        {pw.length > 0 && (
          <div className="mt-2.5">
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    i <= s.score ? s.color : "bg-white/10"
                  }`}
                />
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">{c.auth.strengthLabel} {s.label}</p>
          </div>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full !py-3.5">
        {isSubmitting ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <>
            <UserPlus className="size-5" />
            {c.auth.registerBtn}
          </>
        )}
      </button>
    </motion.form>
  );
}
