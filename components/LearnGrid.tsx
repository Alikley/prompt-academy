"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Layers,
  Wand2,
  Code2,
  Image as ImageIcon,
  BadgeCheck,
  FileCode2,
  Coffee,
  Terminal,
  AppWindow,
  Check,
  Clock3,
  Trophy,
  ChevronLeft,
} from "lucide-react";
import { cn, num } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";

interface LessonRow {
  slug: string;
  title: string;
  excerpt: string;
  minutes: number;
  completed: boolean;
  best: { score: number; total: number } | null;
}

interface ModuleStat {
  slug: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  done: number;
  total: number;
  percent: number;
  lessons: LessonRow[];
}

const ICONS: Record<string, typeof Sparkles> = {
  Sparkles,
  Layers,
  Wand2,
  Code2,
  Image: ImageIcon,
  BadgeCheck,
  FileCode2,
  Coffee,
  Terminal,
  AppWindow,
};

export default function LearnGrid({ modules, lang }: { modules: ModuleStat[]; lang: Lang }) {
  const c = t(lang);
  return (
    <div className="mt-10 space-y-8">
      {modules.map((m, mi) => {
        const Icon = ICONS[m.icon] ?? Sparkles;
        return (
          <motion.section
            key={m.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-4 p-6 border-b border-white/[0.07]">
              <span
                className={cn(
                  "grid place-items-center size-12 rounded-xl bg-gradient-to-br shadow-lg shadow-black/30",
                  m.gradient
                )}
              >
                <Icon className="size-6 text-white" />
              </span>
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-3">
                  <h2 className="font-black text-lg">{m.title}</h2>
                  <span className="text-[11px] font-mono text-slate-500">
                    {c.learn.moduleLabel} {num(mi + 1, lang)}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-slate-400 leading-6 line-clamp-1">
                  {m.description}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32">
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${m.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      className={cn("h-full rounded-full bg-gradient-to-l", m.gradient)}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-500 font-bold text-center">
                    {num(m.done, lang)} {c.learn.ofLessons} {num(m.total, lang)} {c.learn.lessonsShort}
                  </p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-white/[0.05]">
              {m.lessons.map((l, li) => (
                <Link
                  key={l.slug}
                  href={`/learn/${m.slug}/${l.slug}`}
                  className="group flex items-center gap-4 p-5 px-6 hover:bg-white/[0.03] transition-colors"
                >
                  <span
                    className={cn(
                      "grid place-items-center size-8 rounded-lg border text-xs font-mono shrink-0 transition-all",
                      l.completed
                        ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                        : "bg-white/[0.04] border-white/10 text-slate-500 group-hover:border-accent-400/40 group-hover:text-accent-300"
                    )}
                  >
                    {l.completed ? <Check className="size-4" /> : num(li + 1, lang)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={cn(
                        "font-bold text-sm sm:text-[15px] truncate",
                        l.completed ? "text-slate-400" : "text-slate-200 group-hover:text-white"
                      )}
                    >
                      {l.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 truncate">{l.excerpt}</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 text-[11px] font-bold text-slate-500 shrink-0">
                    <span className="flex items-center gap-1">
                      <Clock3 className="size-3.5" />
                      {num(l.minutes, lang)} {c.learn.minutesShort}
                    </span>
                    {l.best && (
                      <span
                        className={cn(
                          "flex items-center gap-1",
                          l.best.score === l.best.total ? "text-emerald-400" : "text-amber-400"
                        )}
                      >
                        <Trophy className="size-3.5" />
                        {num(l.best.score, lang)}/{num(l.best.total, lang)}
                      </span>
                    )}
                  </div>
                  <Chevron
                    className="size-4 text-slate-600 group-hover:text-accent-400 group-hover:-translate-x-1 transition-all shrink-0"
                    rtl={lang === "fa"}
                  />
                </Link>
              ))}
            </div>
          </motion.section>
        );
      })}
    </div>
  );
}

function Chevron({ className, rtl }: { className: string; rtl: boolean }) {
  return (
    <ChevronLeft
      className={className}
      style={rtl ? undefined : { transform: "rotate(180deg)" }}
    />
  );
}
