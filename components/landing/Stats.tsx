"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { t, type Lang } from "@/lib/i18n";
import { num } from "@/lib/utils";

function Counter({ to, suffix = "", lang }: { to: number; suffix?: string; lang: Lang }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {num(val, lang)}
      {suffix}
    </span>
  );
}

export default function Stats({
  lessons,
  techniques,
  minutes,
  lang,
}: {
  lessons: number;
  techniques: number;
  minutes: number;
  lang: Lang;
}) {
  const c = t(lang);
  const items = [
    { to: lessons, suffix: c.stats.lessonsSuffix, label: c.stats.lessonsLabel },
    { to: techniques, suffix: c.stats.techniquesSuffix, label: c.stats.techniquesLabel },
    { to: minutes, suffix: c.stats.minutesSuffix, label: c.stats.minutesLabel },
    { to: 6, suffix: c.stats.sourcesSuffix, label: c.stats.sourcesLabel },
  ];

  return (
    <section className="relative py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden bg-white/10">
          {items.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative p-6 md:p-8 text-center group bg-[#080b17] hover:bg-[#0c101f] transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-black gradient-text tabular-nums">
                <Counter to={s.to} suffix={s.suffix} lang={lang} />
              </div>
              <div className="mt-2 text-xs sm:text-sm text-slate-400 font-semibold">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
