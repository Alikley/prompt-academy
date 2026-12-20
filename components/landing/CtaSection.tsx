"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, Zap } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

export default function CtaSection({ lang }: { lang: Lang }) {
  const c = t(lang);
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-600/25 via-[#0a0d1c] to-accent-500/20 p-10 sm:p-16 text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -top-24 -right-24 size-72 rounded-full bg-brand-500/20 blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-24 -left-24 size-72 rounded-full bg-accent-500/15 blur-3xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold text-slate-200">
              <Zap className="size-3.5 text-amber-400" />
              {c.cta.badge}
            </span>
            <h2 className="mt-6 text-3xl sm:text-5xl font-black leading-snug">
              {c.cta.titleA}
              <br />
              {c.cta.titleB}
            </h2>
            <p className="mt-5 max-w-xl mx-auto leading-8 text-slate-300">{c.cta.subtitle}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/register" className="btn-primary !px-8 !py-3.5 text-base">
                <GraduationCap className="size-5" />
                {c.cta.register}
              </Link>
              <Link href="/login" className="btn-ghost !px-8 !py-3.5 text-base">
                {c.cta.login}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
