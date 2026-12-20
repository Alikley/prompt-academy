"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Clock3,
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
} from "lucide-react";
import { t, type Lang } from "@/lib/i18n";
import { num } from "@/lib/utils";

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

export interface CurriculumModule {
  slug: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  minutes: number;
  lessons: { slug: string; title: string }[];
}

export default function Curriculum({ modules, lang }: { modules: CurriculumModule[]; lang: Lang }) {
  const c = t(lang);

  return (
    <section id="curriculum" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-black">
            {c.curriculum.titleA}
            <span className="gradient-text">{c.curriculum.titleB}</span>
            {c.curriculum.titleC}
          </h2>
          <p className="mt-4 leading-8 text-slate-300">{c.curriculum.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => {
            const Icon = ICONS[m.icon] ?? Sparkles;
            return (
              <motion.div
                key={m.slug}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.55 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 flex flex-col group"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid place-items-center size-12 rounded-xl bg-gradient-to-br ${m.gradient} shadow-lg shadow-black/40`}
                  >
                    <Icon className="size-6 text-white" />
                  </span>
                  <span className="text-5xl font-black text-white/[0.07] select-none font-mono">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-black">{m.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-slate-400 flex-1">{m.description}</p>

                <div className="mt-4 flex items-center gap-3 text-[11px] text-slate-500 font-semibold">
                  <span className="flex items-center gap-1">
                    <Layers className="size-3.5" />
                    {num(m.lessons.length, lang)} {c.curriculum.lessonsLabel}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock3 className="size-3.5" />
                    {num(m.minutes, lang)} {c.curriculum.minutesLabel}
                  </span>
                </div>

                <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {m.lessons.map((l, li) => (
                    <Link
                      key={l.slug}
                      href={`/learn/${m.slug}/${l.slug}`}
                      className="flex items-center gap-2 text-[13px] text-slate-300 hover:text-accent-300 transition-colors group/link"
                    >
                      <span className="font-mono text-[10px] text-slate-600 group-hover/link:text-accent-400">
                        {num(`${i + 1}.${li + 1}`, lang)}
                      </span>
                      <span className="truncate">{l.title}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
