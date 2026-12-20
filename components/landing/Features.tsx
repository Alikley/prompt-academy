"use client";

import { motion } from "framer-motion";
import {
  BookOpenCheck,
  MousePointerClick,
  ListChecks,
  TrendingUp,
  Wand2,
  Palette,
} from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

const ICONS = [BookOpenCheck, MousePointerClick, ListChecks, TrendingUp, Wand2, Palette];
const COLORS = [
  "text-brand-300 bg-brand-500/12",
  "text-accent-300 bg-accent-500/12",
  "text-emerald-300 bg-emerald-500/12",
  "text-amber-300 bg-amber-500/12",
  "text-rose-300 bg-rose-500/12",
  "text-blue-300 bg-blue-500/12",
];

export default function Features({ lang }: { lang: Lang }) {
  const c = t(lang);
  const features = c.features.items;

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-black">
            {c.features.titleA}
            <span className="gradient-text">{c.features.titleB}</span>
            {c.features.titleC}
          </h2>
          <p className="mt-4 leading-8 text-slate-300">{c.features.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.55 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 group"
              >
                <span
                  className={`inline-grid place-items-center size-12 rounded-xl ${COLORS[i]} border border-white/10 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-4 font-black text-lg">{f.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
