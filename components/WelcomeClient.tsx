"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Palette, Languages, GraduationCap, Settings as SettingsIcon, Play } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

const STEP_ICONS = [Palette, Languages, GraduationCap];
const STEP_COLORS = [
  { text: "text-brand-300", bg: "bg-brand-500/12", border: "border-brand-400/25" },
  { text: "text-accent-300", bg: "bg-accent-500/12", border: "border-accent-400/25" },
  { text: "text-emerald-300", bg: "bg-emerald-500/12", border: "border-emerald-400/25" },
];

export default function WelcomeClient({ lang }: { lang: Lang }) {
  const c = t(lang);
  const steps = c.welcome.steps;

  return (
    <div className="relative min-h-screen pt-32 pb-24 overflow-hidden">
      <div className="grid-pattern absolute inset-0" />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 left-[15%] size-[420px] rounded-full bg-brand-600/20 blur-[130px]"
      />
      <motion.div
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 -right-16 size-[380px] rounded-full bg-accent-500/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
          className="inline-grid place-items-center size-20 rounded-full bg-emerald-500/12 border border-emerald-400/30"
        >
          <CheckCircle2 className="size-10 text-emerald-400" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-300"
        >
          {c.welcome.badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.55 }}
          className="mt-5 text-4xl sm:text-5xl font-black leading-snug"
        >
          {c.welcome.titleA}
          <span className="gradient-text">{c.welcome.titleB}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-slate-300 leading-8 max-w-xl mx-auto"
        >
          {c.welcome.subtitle}
        </motion.p>

        <div className="mt-12 grid gap-5 text-start sm:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = STEP_ICONS[i];
            const color = STEP_COLORS[i];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + i * 0.15, duration: 0.55 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 border"
              >
                <div className="flex items-center justify-between">
                  <span className={`grid place-items-center size-12 rounded-xl ${color.bg} border ${color.border}`}>
                    <Icon className={`size-6 ${color.text}`} />
                  </span>
                  <span className="text-4xl font-black text-white/[0.08] font-mono select-none">
                    {i + 1}
                  </span>
                </div>
                <h2 className="mt-4 font-black text-[15px] leading-6">{s.title}</h2>
                <p className="mt-2 text-[13px] leading-6 text-slate-400">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <Link href="/settings" className="btn-primary !px-7 !py-3.5">
            <SettingsIcon className="size-5" />
            {c.welcome.openSettings}
          </Link>
          <Link href="/learn" className="btn-ghost !px-7 !py-3.5">
            <Play className="size-4 text-accent-400" />
            {c.welcome.startLearning}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
