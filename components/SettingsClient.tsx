"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Palette, Languages, User2, Check, Database, LogOut, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";
import { THEMES, type ThemeId } from "@/lib/themes";

interface DbState {
  ok: boolean | null;
  engine: string | null;
}

export default function SettingsClient({
  lang,
  theme,
  user,
}: {
  lang: Lang;
  theme: ThemeId;
  user: { name: string; email: string } | null;
}) {
  const c = t(lang);
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);
  const [db, setDb] = useState<DbState>({ ok: null, engine: null });

  useEffect(() => {
    fetch("/api/db-status")
      .then((r) => r.json())
      .then((j) => setDb({ ok: !!j.ok, engine: j.engine ?? null }))
      .catch(() => setDb({ ok: false, engine: null }));
  }, []);

  function flashSaved() {
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1600);
  }

  async function applyTheme(next: ThemeId) {
    if (next === theme || busy) return;
    setBusy(`theme-${next}`);
    document.documentElement.dataset.theme = next; // instant preview
    document.cookie = `theme=${next}; path=/; max-age=31536000; samesite=lax`;
    try {
      await fetch("/api/prefs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: next }),
      });
      flashSaved();
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function applyLang(next: Lang) {
    if (next === lang || busy) return;
    setBusy(`lang-${next}`);
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    try {
      await fetch("/api/prefs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: next }),
      });
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const t9n = t(lang);

  return (
    <div className="pt-32 pb-24 mx-auto max-w-4xl px-4 sm:px-6">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-xs font-bold text-brand-300">
          <Palette className="size-3.5" />
          {c.settings.badge}
        </span>
        <h1 className="mt-5 text-3xl sm:text-4xl font-black">
          {c.settings.titleA}
          <span className="gradient-text">{c.settings.titleB}</span>
        </h1>
        <p className="mt-4 leading-8 text-slate-300">{c.settings.subtitle}</p>
      </motion.header>

      <div className="mt-12 space-y-10">
        {/* ---------------- appearance ---------------- */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <h2 className="flex items-center gap-2.5 text-lg font-black">
            <span className="grid place-items-center size-9 rounded-xl bg-brand-500/15 border border-brand-400/30">
              <Palette className="size-4.5 text-brand-300" />
            </span>
            {c.settings.appearance}
          </h2>
          <p className="mt-2 text-sm text-slate-400">{c.settings.appearanceDesc}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {THEMES.map((th, i) => {
              const meta = t9n.themes[th.id];
              const active = th.id === theme;
              return (
                <motion.button
                  key={th.id}
                  onClick={() => applyTheme(th.id)}
                  disabled={busy !== null}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={cn(
                    "relative rounded-2xl border p-5 text-start transition-all",
                    active
                      ? "border-accent-400/50 bg-white/[0.06] shadow-lg"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  )}
                >
                  {active && (
                    <span className="absolute top-3 end-3 flex items-center gap-1 rounded-full bg-accent-500/15 border border-accent-400/40 px-2 py-0.5 text-[10px] font-bold text-accent-300">
                      <Check className="size-3" />
                      {c.settings.current}
                    </span>
                  )}
                  <span
                    className="block h-10 w-full rounded-xl border border-white/10"
                    style={{
                      background: `linear-gradient(120deg, ${th.swatch.b600}, ${th.swatch.b500} 55%, ${th.swatch.a400})`,
                    }}
                  />
                  <span className="mt-3 block font-black text-sm">{meta.name}</span>
                  <span className="mt-1 block text-[12px] leading-5 text-slate-400">{meta.desc}</span>
                  <span className="mt-3 flex gap-1.5">
                    {[th.swatch.b600, th.swatch.b500, th.swatch.a400].map((col) => (
                      <span
                        key={col}
                        className="size-4 rounded-full border border-white/15"
                        style={{ background: col }}
                      />
                    ))}
                  </span>
                  {busy === `theme-${th.id}` && (
                    <Loader2 className="absolute top-3 start-3 size-4 animate-spin text-accent-400" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.section>

        {/* ---------------- language ---------------- */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="flex items-center gap-2.5 text-lg font-black">
            <span className="grid place-items-center size-9 rounded-xl bg-accent-500/15 border border-accent-400/30">
              <Languages className="size-4.5 text-accent-300" />
            </span>
            {c.settings.language}
          </h2>
          <p className="mt-2 text-sm text-slate-400">{c.settings.languageDesc}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 max-w-xl">
            {([
              { code: "en" as Lang, label: "English", sample: "Learn prompt engineering" },
              { code: "fa" as Lang, label: "فارسی", sample: "آموزش پرامپت‌نویسی" },
            ]).map((l) => {
              const active = l.code === lang;
              return (
                <button
                  key={l.code}
                  onClick={() => applyLang(l.code)}
                  disabled={busy !== null}
                  className={cn(
                    "relative rounded-2xl border p-5 text-start transition-all",
                    active
                      ? "border-accent-400/50 bg-white/[0.06]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  )}
                >
                  {active && (
                    <span className="absolute top-3 end-3 flex items-center gap-1 rounded-full bg-accent-500/15 border border-accent-400/40 px-2 py-0.5 text-[10px] font-bold text-accent-300">
                      <Check className="size-3" />
                      {c.settings.current}
                    </span>
                  )}
                  <span className="block font-black">{l.label}</span>
                  <span className="mt-1 block text-[13px] text-slate-400">{l.sample}</span>
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* ---------------- account ---------------- */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="flex items-center gap-2.5 text-lg font-black">
            <span className="grid place-items-center size-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30">
              <User2 className="size-4.5 text-emerald-300" />
            </span>
            {c.settings.account}
          </h2>

          {user ? (
            <div className="mt-6 glass rounded-2xl p-6 max-w-xl">
              <p className="text-sm">
                <span className="text-slate-400">{c.settings.name}: </span>
                <b className="font-black">{user.name}</b>
              </p>
              <p className="mt-2 text-sm">
                <span className="text-slate-400">{c.settings.email}: </span>
                <b dir="ltr" className="font-mono text-slate-200">
                  {user.email}
                </b>
              </p>
              <button
                onClick={logout}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-sm font-bold text-rose-300 hover:bg-rose-500/20 transition-colors"
              >
                <LogOut className="size-4" />
                {c.nav.logout}
              </button>
            </div>
          ) : (
            <div className="mt-6 glass rounded-2xl p-6 max-w-xl text-sm leading-7 text-slate-400">
              {c.settings.guest}{" "}
              <Link
                href="/register"
                className="font-bold text-accent-400 hover:text-accent-300 transition-colors"
              >
                {c.nav.register}
              </Link>
            </div>
          )}
        </motion.section>

        {/* ---------------- database ---------------- */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="flex items-center gap-2.5 text-lg font-black">
            <span className="grid place-items-center size-9 rounded-xl bg-blue-500/15 border border-blue-400/30">
              <Database className="size-4.5 text-blue-300" />
            </span>
            {c.settings.dbStatus}
          </h2>
          <div className="mt-6 glass rounded-2xl p-6 max-w-xl flex items-center gap-3 text-sm font-bold">
            {db.ok === null ? (
              <>
                <Loader2 className="size-4.5 animate-spin text-slate-400" />
                <span className="text-slate-400">{c.settings.dbChecking}</span>
              </>
            ) : db.ok ? (
              <>
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-emerald-300">
                  {c.settings.dbOk}
                  {db.engine === "tidb" ? " · TiDB" : ""}
                </span>
              </>
            ) : (
              <>
                <span className="size-2.5 rounded-full bg-rose-400" />
                <span className="text-rose-300">{c.settings.dbFail}</span>
              </>
            )}
          </div>
        </motion.section>
      </div>

      {/* saved flash */}
      {savedFlash && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-5 py-2.5 text-sm font-bold text-emerald-300 backdrop-blur-md"
        >
          <Check className="inline size-4 me-1.5" />
          {c.settings.themeSaved}
        </motion.div>
      )}
    </div>
  );
}
