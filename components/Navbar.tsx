"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, LogOut, GraduationCap, User2, Settings, Palette, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";
import { THEMES, type ThemeId } from "@/lib/themes";

interface NavUser {
  name: string;
  email: string;
}

export default function Navbar({
  user,
  lang,
  theme,
}: {
  user: NavUser | null;
  lang: Lang;
  theme: ThemeId;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const paletteRef = useRef<HTMLDivElement>(null);
  const c = t(lang);

  const LINKS = [
    { href: "/", label: c.nav.home },
    { href: "/learn", label: c.nav.learn },
    { href: "/builder", label: c.nav.builder },
    { href: "/resources", label: c.nav.resources },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        setPaletteOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  async function savePrefs(payload: { language?: Lang; theme?: ThemeId }) {
    setBusy(true);
    try {
      await fetch("/api/prefs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function switchLang(next: Lang) {
    if (next === lang || busy) return;
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    await savePrefs({ language: next });
  }

  async function switchTheme(next: ThemeId) {
    if (next === theme || busy) return;
    document.documentElement.dataset.theme = next; // instant feedback
    document.cookie = `theme=${next}; path=/; max-age=31536000; samesite=lax`;
    await savePrefs({ theme: next });
    setPaletteOpen(false);
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const LangSwitch = ({ compact = false }: { compact?: boolean }) => (
    <div
      className={cn(
        "flex items-center rounded-full border border-white/10 bg-white/5 p-0.5",
        compact ? "text-xs" : "text-xs"
      )}
      dir="ltr"
    >
      {(["en", "fa"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => switchLang(l)}
          disabled={busy}
          className={cn(
            "relative rounded-full px-2.5 py-1 font-bold transition-colors",
            l === lang ? "text-white" : "text-slate-400 hover:text-slate-200"
          )}
        >
          {l === lang && (
            <motion.span
              layoutId={compact ? "lang-pill-m" : "lang-pill"}
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-600/60 to-accent-500/50 border border-white/10"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          )}
          {l === "en" ? "EN" : "فا"}
        </button>
      ))}
    </div>
  );

  const ThemeDots = ({ inMenu = false }: { inMenu?: boolean }) => (
    <div ref={inMenu ? undefined : paletteRef} className={cn("relative", inMenu && "static")}>
      {!inMenu && (
        <button
          onClick={() => setPaletteOpen((v) => !v)}
          className="grid place-items-center size-9 rounded-full border border-white/10 bg-white/5 text-accent-400 hover:border-accent-400/40 transition-colors"
          aria-label={c.nav.theme}
          title={c.nav.theme}
        >
          <Palette className="size-4" />
        </button>
      )}
      <AnimatePresence>
        {(paletteOpen || inMenu) && (
          <motion.div
            initial={inMenu ? false : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={inMenu ? undefined : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className={cn(
              "grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#0a0d1c]/95 backdrop-blur-xl p-2.5 shadow-2xl shadow-black/50",
              inMenu
                ? "w-full"
                : "absolute top-11 end-0 z-50 w-64"
            )}
          >
            {THEMES.map((th) => (
              <button
                key={th.id}
                onClick={() => switchTheme(th.id)}
                disabled={busy}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-2.5 py-2 text-start transition-colors",
                  th.id === theme
                    ? "border-accent-400/40 bg-white/[0.06]"
                    : "border-transparent hover:bg-white/[0.05]"
                )}
              >
                <span
                  className="size-4 shrink-0 rounded-full border border-white/20"
                  style={{ background: `linear-gradient(120deg, ${th.swatch.b600}, ${th.swatch.a400})` }}
                />
                <span className="truncate text-[11px] font-bold text-slate-200">
                  {t(lang).themes[th.id].name}
                </span>
                {th.id === theme && <Check className="ms-auto size-3 text-accent-400" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#070a16]/85 backdrop-blur-xl border-b border-white/10 py-2"
          : "bg-transparent py-4"
      )}
    >
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <motion.span
            whileHover={{ rotate: 12, scale: 1.08 }}
            className="grid place-items-center size-10 rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 shadow-lg shadow-brand-600/40"
          >
            <Sparkles className="size-5 text-white" />
          </motion.span>
          <span className="font-extrabold text-lg tracking-tight hidden sm:block">
            {lang === "fa" ? (
              <>
                آکادمی <span className="gradient-text">پرامپت</span>
              </>
            ) : (
              <>
                Prompt <span className="gradient-text">Academy</span>
              </>
            )}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors",
                  active ? "text-white" : "text-slate-300 hover:text-white"
                )}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-white/10 border border-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <LangSwitch />
          <ThemeDots />
          <Link
            href="/settings"
            className={cn(
              "grid place-items-center size-9 rounded-full border transition-colors",
              pathname.startsWith("/settings")
                ? "border-accent-400/40 bg-white/[0.08] text-accent-400"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-accent-400/40 hover:text-accent-400"
            )}
            aria-label={c.nav.settings}
            title={c.nav.settings}
          >
            <Settings className="size-4" />
          </Link>
          {user ? (
            <>
              <span className="flex items-center gap-2 text-sm text-slate-300 border border-white/10 rounded-full px-3 py-1.5 bg-white/5 max-w-40">
                <User2 className="size-4 text-accent-400 shrink-0" />
                <span className="truncate">{user.name}</span>
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-rose-400 transition-colors px-3 py-2 rounded-lg hover:bg-rose-500/10"
              >
                <LogOut className="size-4" />
                {c.nav.logout}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold text-slate-200 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                {c.nav.login}
              </Link>
              <Link href="/register" className="btn-primary !py-2 !px-5 text-sm">
                <GraduationCap className="size-4" />
                {c.nav.register}
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid place-items-center size-10 rounded-lg border border-white/10 bg-white/5 text-white"
          aria-label={c.nav.menu}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#070a16]/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ x: 24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={l.href}
                    className="block px-4 py-3 rounded-lg text-sm font-semibold text-slate-200 hover:bg-white/5 hover:text-white"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <div className="border-t border-white/10 my-2" />
              <div className="flex items-center justify-between gap-3 px-2 py-2">
                <LangSwitch compact />
                <ThemeDots inMenu />
              </div>
              <div className="border-t border-white/10 my-2" />
              {user ? (
                <>
                  <span className="px-4 py-2 text-sm text-accent-400 font-bold truncate">
                    {user.name}
                  </span>
                  <Link
                    href="/settings"
                    className="text-start px-4 py-3 rounded-lg text-sm font-semibold text-slate-200 hover:bg-white/5"
                  >
                    {c.nav.settings}
                  </Link>
                  <button
                    onClick={logout}
                    className="text-start px-4 py-3 rounded-lg text-sm font-semibold text-rose-400 hover:bg-rose-500/10"
                  >
                    {c.nav.logout}
                  </button>
                </>
              ) : (
                <div className="flex gap-2 px-2 pt-2">
                  <Link href="/login" className="btn-ghost flex-1 !py-2.5 text-sm">
                    {c.nav.login}
                  </Link>
                  <Link href="/register" className="btn-primary flex-1 !py-2.5 text-sm">
                    {c.nav.register}
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
