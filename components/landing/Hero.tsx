"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Play, ShieldCheck, Sparkles, ChevronDown } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

const CHIP_COLORS = [
  "bg-brand-500/15 text-brand-300 border-brand-400/30",
  "bg-accent-500/15 text-accent-300 border-accent-400/30",
  "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  "bg-rose-500/15 text-rose-300 border-rose-400/30",
];
const CHIP_POS = [
  "top-[8%] -right-3 sm:-right-6",
  "top-[38%] -left-3 sm:-left-8",
  "bottom-[26%] -right-2 sm:-right-7",
  "bottom-[4%] -left-2 sm:-left-5",
];

function Typewriter({ examples }: { examples: string[] }) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);

  useEffect(() => {
    const full = examples[i];
    let t: ReturnType<typeof setTimeout>;
    if (text.length < full.length) {
      t = setTimeout(() => setText(full.slice(0, text.length + 1)), 42);
    } else {
      t = setTimeout(() => {
        setI((v) => (v + 1) % examples.length);
        setText("");
      }, 3200);
    }
    return () => clearTimeout(t);
  }, [text, i, examples]);

  const current = examples[i];
  const isFa = /[\u0600-\u06FF]/.test(current);

  return (
    <div
      className="whitespace-pre-wrap text-[13px] leading-7 min-h-[168px]"
      dir={isFa ? "rtl" : "ltr"}
      style={{ textAlign: isFa ? "right" : "left", fontFamily: isFa ? undefined : "var(--font-mono)" }}
    >
      {text || "\u200f"}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ repeat: Infinity, duration: 0.9 }}
        className="inline-block w-[2px] h-4 align-middle bg-accent-400 mx-0.5"
      />
    </div>
  );
}

export default function Hero({ lang }: { lang: Lang }) {
  const c = t(lang);
  const chips = [c.hero.chips.role, c.hero.chips.context, c.hero.chips.task, c.hero.chips.format];

  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
      <div className="grid-pattern absolute inset-0" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 right-[10%] size-[420px] rounded-full bg-brand-600/25 blur-[130px]"
      />
      <motion.div
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 -left-24 size-[380px] rounded-full bg-accent-500/20 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-xs font-bold text-brand-300"
            >
              <Sparkles className="size-3.5" />
              {c.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-4xl font-black leading-[1.35] sm:text-5xl sm:leading-[1.3]"
            >
              {lang === "fa" ? (
                <>
                  {c.hero.titleA}
                  <span className="gradient-text">{c.hero.titleB}</span>
                  <br />
                  استاندارد و تعاملی یاد بگیر
                </>
              ) : (
                <>
                  {c.hero.titleA}
                  <span className="gradient-text">{c.hero.titleB}</span>
                  <br />
                  structured, standard, interactive
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.6 }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-8 text-slate-300"
            >
              {c.hero.subtitle}
              <b className="text-accent-300">{c.hero.subtitleCoding}</b>
              {c.hero.subtitleAnd}
              <b className="text-rose-300">{c.hero.subtitleImage}</b>
              {c.hero.subtitleEnd}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.46 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link href="/register" className="btn-primary">
                <GraduationCap className="size-5" />
                {c.hero.ctaPrimary}
              </Link>
              <Link href="/builder" className="btn-ghost">
                <Play className="size-4 text-accent-400" />
                {c.hero.ctaSecondary}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="mt-8 flex items-center gap-2 text-xs text-slate-400"
            >
              <ShieldCheck className="size-4 text-emerald-400" />
              {c.hero.note}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {chips.map((label, i) => (
              <motion.span
                key={label}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" }}
                className={`absolute z-10 hidden sm:inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] font-bold backdrop-blur-md ${CHIP_COLORS[i]} ${CHIP_POS[i]}`}
              >
                {label}
              </motion.span>
            ))}

            <div className="glass relative rounded-2xl p-5 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-3 rounded-full bg-rose-500/80" />
                  <span className="size-3 rounded-full bg-amber-400/80" />
                  <span className="size-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] font-bold text-slate-400">{c.hero.demoLabel}</span>
              </div>
              <div className="pt-4">
                <Typewriter examples={c.hero.examples} />
              </div>
              <div className="mt-4 border-t border-white/10 pt-3 text-[11px] text-slate-500">
                {c.hero.demoFooter}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="mt-20 hidden lg:flex justify-center"
        >
          <ChevronDown className="size-6 text-slate-500" />
        </motion.div>
      </div>
    </section>
  );
}
