"use client";

import { t, type Lang } from "@/lib/i18n";

export default function Marquee({ lang }: { lang: Lang }) {
  const techs = t(lang).marquee;
  const doubled = [...techs, ...techs];
  return (
    <section className="relative py-10 overflow-hidden border-y border-white/5 bg-white/[0.015]">
      <div dir="ltr" className="flex w-max animate-marquee gap-3 px-4">
        {doubled.map((tch, i) => (
          <span
            key={`${tch}-${i}`}
            dir="auto"
            className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm font-bold text-slate-300 hover:text-accent-300 hover:border-accent-400/40 transition-colors"
          >
            {tch}
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#05060f] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#05060f] to-transparent" />
    </section>
  );
}
