"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Info,
  Lightbulb,
  ListOrdered,
  TriangleAlert,
  X,
} from "lucide-react";
import type { LessonSection } from "@/lib/types";
import { cn } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";

function CopyBtn({ text, lang }: { text: string; lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const c = t(lang);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-bold text-slate-300 hover:text-white hover:bg-white/10 transition-all"
      aria-label={c.content.copy}
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-emerald-400" />
          {c.content.copied}
        </>
      ) : (
        <>
          <Copy className="size-3.5" />
          {c.content.copy}
        </>
      )}
    </button>
  );
}

const CALLOUT_STYLE = {
  tip: {
    icon: Lightbulb,
    border: "border-emerald-400/30",
    bg: "bg-emerald-500/[0.07]",
    text: "text-emerald-300",
    labelKey: "tip" as const,
  },
  warning: {
    icon: TriangleAlert,
    border: "border-amber-400/30",
    bg: "bg-amber-500/[0.07]",
    text: "text-amber-300",
    labelKey: "warning" as const,
  },
  info: {
    icon: Info,
    border: "border-accent-400/30",
    bg: "bg-accent-500/[0.07]",
    text: "text-accent-300",
    labelKey: "info" as const,
  },
};

function Section({ section, lang, index }: { section: LessonSection; index: number; lang: Lang }) {
  const c = t(lang);
  switch (section.type) {
    case "heading":
      return (
        <motion.h3
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          className="pt-4 text-xl font-black text-white flex items-center gap-3"
        >
          <span className="inline-block h-6 w-1.5 rounded-full bg-gradient-to-b from-brand-400 to-accent-400" />
          {section.text}
        </motion.h3>
      );

    case "text":
      return (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          className="prose-lesson space-y-4"
        >
          {section.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </motion.div>
      );

    case "list":
      return (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
        >
          {section.ordered ? (
            <ol className="space-y-3">
              {section.items.map((it, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-200 leading-8">
                  <span className="mt-1 grid place-items-center size-6 shrink-0 rounded-lg bg-brand-500/15 border border-brand-400/30 text-xs font-black text-brand-300 font-mono">
                    {i + 1}
                  </span>
                  <span>{it}</span>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="space-y-3">
              {section.items.map((it, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-200 leading-8">
                  <span className="mt-3.5 size-2 shrink-0 rounded-full bg-gradient-to-r from-brand-400 to-accent-400" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      );

    case "callout": {
      const cs = CALLOUT_STYLE[section.variant];
      const Icon = cs.icon;
      return (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          className={cn("rounded-xl border p-5", cs.border, cs.bg)}
        >
          <div className="flex items-center gap-2.5">
            <Icon className={cn("size-5", cs.text)} />
            <h4 className={cn("font-black", cs.text)}>
              {c.content[cs.labelKey]}
              <span className="mx-1 text-slate-500">/</span>
              <span className="text-slate-200 font-bold">{section.title}</span>
            </h4>
          </div>
          <p className="mt-2.5 text-sm leading-7 text-slate-300">{section.body}</p>
        </motion.div>
      );
    }

    case "comparison":
      return (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          className="space-y-3"
        >
          {section.title && (
            <h4 className="text-sm font-black text-slate-300">{section.title}</h4>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-5">
              <div className="flex items-center gap-2 text-rose-300 font-black text-sm">
                <X className="size-4.5" />
                {section.bad.title}
              </div>
              <pre className="mt-3 whitespace-pre-wrap text-[13px] leading-7 text-slate-300">
                {section.bad.body}
              </pre>
            </div>
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5">
              <div className="flex items-center gap-2 text-emerald-300 font-black text-sm">
                <Check className="size-4.5" />
                {section.good.title}
              </div>
              <pre className="mt-3 whitespace-pre-wrap text-[13px] leading-7 text-slate-300">
                {section.good.body}
              </pre>
            </div>
          </div>
          {section.note && (
            <p className="text-[13px] leading-7 text-slate-400 border-s-2 border-accent-400/50 ps-3">
              {section.note}
            </p>
          )}
        </motion.div>
      );

    case "codeBlock":
      return (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          className="rounded-xl border border-white/10 bg-[#080b17] overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
            <span className="text-[11px] font-bold text-slate-400">
              {section.title ?? c.content.codeTitle}
            </span>
            <CopyBtn text={section.body} lang={lang} />
          </div>
          <pre className="code-ltr overflow-x-auto p-4 text-[12.5px] leading-7 text-accent-100/90">
            {section.body}
          </pre>
        </motion.div>
      );

    case "table":
      return (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          className="overflow-x-auto rounded-xl border border-white/10"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-white/[0.05]">
                {section.headers.map((h) => (
                  <th key={h} className="px-4 py-3 text-start font-black text-slate-200 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, i) => (
                <tr key={i} className="border-t border-white/[0.07] hover:bg-white/[0.025] transition-colors">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={cn(
                        "px-4 py-3 leading-7 text-slate-300",
                        j === 0 && "font-bold text-slate-200"
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      );

    default:
      return null;
  }
}

export default function LessonContent({
  sections,
  lang,
}: {
  sections: LessonSection[];
  lang: Lang;
}) {
  return (
    <div className="space-y-7">
      {sections.map((s, i) => (
        <Section key={i} section={s} index={i} lang={lang} />
      ))}
    </div>
  );
}
