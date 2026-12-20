import type { ReactNode } from "react";
import Link from "next/link";
import { Sparkles, ShieldCheck, ListChecks, TrendingUp } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";
import { num } from "@/lib/utils";

export default function AuthShell({
  lang,
  totalLessons,
  title,
  subtitle,
  children,
  footer,
}: {
  lang: Lang;
  totalLessons: number;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  const c = t(lang);
  const points = [
    { icon: ShieldCheck, text: c.auth.marketingPoints[0] },
    { icon: ListChecks, text: c.auth.marketingPoints[1] },
    { icon: TrendingUp, text: c.auth.marketingPoints[2] },
  ];

  return (
    <div className="relative min-h-screen pt-28 pb-16 overflow-hidden">
      <div className="grid-pattern absolute inset-0" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 size-[420px] rounded-full bg-brand-600/20 blur-[130px]" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 grid gap-10 lg:grid-cols-2 lg:items-center">
        {/* marketing side */}
        <div className="hidden lg:block">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-xs font-bold text-brand-300">
            <Sparkles className="size-3.5" />
            {c.auth.marketingBadge}
          </span>
          <h2 className="mt-6 text-4xl font-black leading-[1.4]">
            {c.auth.marketingTitleA}
            <br />
            <span className="gradient-text">{c.auth.marketingTitleB}</span>
          </h2>
          <p className="mt-5 max-w-md leading-8 text-slate-300">
            {c.auth.marketingSubtitle.replace("{total}", num(totalLessons, lang))}
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((f) => (
              <li key={f.text} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="grid place-items-center size-9 rounded-lg bg-white/5 border border-white/10">
                  <f.icon className="size-4.5 text-accent-400" />
                </span>
                {f.text}
              </li>
            ))}
          </ul>
        </div>

        {/* form card */}
        <div className="glass rounded-2xl p-8 sm:p-10 shadow-2xl shadow-black/40">
          <h1 className="text-2xl font-black">{title}</h1>
          <p className="mt-2 mb-8 text-sm text-slate-400">{subtitle}</p>
          {children}
          <div className="mt-6 text-center text-sm text-slate-400">{footer}</div>
          <div className="mt-8 text-center">
            <Link
              href="/"
              className="text-xs text-slate-500 hover:text-accent-400 transition-colors"
            >
              {c.auth.backHome}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
