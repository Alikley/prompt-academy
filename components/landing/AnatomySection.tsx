"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MousePointerClick } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

const EN_TERMS = ["Role", "Context", "Task", "Constraints", "Format", "Examples"];

const COLORS = [
  { border: "border-violet-400", bg: "bg-violet-500/12", text: "text-violet-300", dot: "bg-violet-400" },
  { border: "border-cyan-400", bg: "bg-cyan-500/12", text: "text-cyan-300", dot: "bg-cyan-400" },
  { border: "border-emerald-400", bg: "bg-emerald-500/12", text: "text-emerald-300", dot: "bg-emerald-400" },
  { border: "border-amber-400", bg: "bg-amber-500/12", text: "text-amber-300", dot: "bg-amber-400" },
  { border: "border-rose-400", bg: "bg-rose-500/12", text: "text-rose-300", dot: "bg-rose-400" },
  { border: "border-blue-400", bg: "bg-blue-500/12", text: "text-blue-300", dot: "bg-blue-400" },
];

export default function AnatomySection({ lang }: { lang: Lang }) {
  const c = t(lang);
  const parts = c.anatomy.parts;
  const [active, setActive] = useState(0);
  const activePart = parts[active];
  const activeColor = COLORS[active];

  return (
    <section id="anatomy" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-500/10 px-4 py-1.5 text-xs font-bold text-accent-300">
            <MousePointerClick className="size-3.5" />
            {c.anatomy.badge}
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-black leading-snug">
            {c.anatomy.titleA}
            <span className="gradient-text">{c.anatomy.titleB}</span>
          </h2>
          <p className="mt-4 leading-8 text-slate-300">{c.anatomy.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-4 sm:p-6 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-xs font-bold text-slate-400">{c.anatomy.cardLabel}</span>
                <span className="text-[10px] font-mono text-slate-500">prompt anatomy</span>
              </div>
              {parts.map((p, i) => (
                <motion.button
                  key={EN_TERMS[i]}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.06 * i }}
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className={`w-full text-start rounded-xl border-s-4 p-4 cursor-pointer transition-all duration-300 ${COLORS[i].border} ${COLORS[i].bg} ${
                    active === i ? "ring-2 ring-white/25 scale-[1.02]" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-full ${COLORS[i].dot}`} />
                    <span className={`text-sm font-black ${COLORS[i].text}`}>{p.label}</span>
                    <span className="text-[11px] font-mono text-slate-500">{EN_TERMS[i]}</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-200">{p.sample}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 lg:sticky lg:top-28"
          >
            <div className="glass rounded-2xl p-6 min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3">
                    <span className={`size-10 rounded-xl grid place-items-center ${activeColor.bg} border border-white/10`}>
                      <span className={`font-black text-lg ${activeColor.text}`}>
                        {EN_TERMS[active][0]}
                      </span>
                    </span>
                    <div>
                      <h3 className="text-lg font-black">{activePart.label}</h3>
                      <span className="text-[11px] font-mono text-slate-500">{EN_TERMS[active]}</span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <h4 className="text-xs font-black text-accent-400">{c.anatomy.what}</h4>
                      <p className="mt-1.5 text-sm leading-7 text-slate-300">{activePart.what}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-brand-400">{c.anatomy.why}</h4>
                      <p className="mt-1.5 text-sm leading-7 text-slate-300">{activePart.why}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <Link
                href="/learn/anatomy/six-parts"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-accent-400 hover:text-accent-300 transition-colors"
              >
                {c.anatomy.ctaLesson}
                <ArrowLeft className={`size-4 ${lang === "fa" ? "" : "rotate-180"}`} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
