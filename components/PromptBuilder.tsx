"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, RotateCcw, MessageSquareText, Code2, Image as ImageIcon, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";

type TabKey = "general" | "coding" | "image";

/* ------------------------------ general/coding ----------------------------- */

interface FieldKey {
  key: string;
  label: string;
  hint: string;
  type: "text" | "textarea";
  optional?: boolean;
}

function generalFields(c: ReturnType<typeof t>) {
  return [
    { key: "role", label: c.builder.fields.role, hint: c.builder.fields.roleHint, type: "text" },
    { key: "context", label: c.builder.fields.context, hint: c.builder.fields.contextHint, type: "textarea", optional: true },
    { key: "task", label: c.builder.fields.task, hint: c.builder.fields.taskHint, type: "textarea" },
    { key: "constraints", label: c.builder.fields.constraints, hint: c.builder.fields.constraintsHint, type: "textarea", optional: true },
    { key: "format", label: c.builder.fields.format, hint: c.builder.fields.formatHint, type: "text", optional: true },
    { key: "example", label: c.builder.fields.example, hint: c.builder.fields.exampleHint, type: "textarea", optional: true },
  ] as FieldKey[];
}

function codingFields(c: ReturnType<typeof t>) {
  return [
    { key: "role", label: c.builder.fields.role, hint: c.builder.fields.roleHint, type: "text" },
    { key: "stack", label: c.builder.fields.stack, hint: c.builder.fields.stackHint, type: "text" },
    { key: "task", label: c.builder.fields.task, hint: c.builder.fields.taskHint, type: "textarea" },
    { key: "io", label: c.builder.fields.io, hint: c.builder.fields.ioHint, type: "textarea", optional: true },
    { key: "constraints", label: c.builder.fields.constraints, hint: c.builder.fields.constraintsHint, type: "textarea", optional: true },
    { key: "format", label: c.builder.fields.formatOut, hint: c.builder.fields.formatOutHint, type: "text", optional: true },
  ] as FieldKey[];
}

const HEADERS: Record<string, { fa: string; en: string }> = {
  role: { fa: "نقش", en: "Role" },
  context: { fa: "زمینه", en: "Context" },
  task: { fa: "وظیفه", en: "Task" },
  stack: { fa: "استک و نسخه", en: "Stack" },
  io: { fa: "ورودی/خروجی", en: "Input/Output" },
  constraints: { fa: "قیدها", en: "Constraints" },
  format: { fa: "قالب خروجی", en: "Format" },
  example: { fa: "نمونه‌ی خروجی", en: "Example" },
};

function buildStructuredPrompt(fields: FieldKey[], values: Record<string, string>, lang: Lang) {
  const parts: { key: string; label: string; body: string }[] = [];
  for (const f of fields) {
    const v = (values[f.key] ?? "").trim();
    if (!v) continue;
    const h = HEADERS[f.key];
    const label =
      lang === "fa"
        ? `${h?.fa ?? f.label} (${h?.en ?? ""})`
        : h?.en ?? f.label;
    parts.push({ key: f.key, label, body: v });
  }
  if (parts.length === 0) return "";
  return parts.map((p) => `## ${p.label}\n${p.body}`).join("\n\n");
}

/* ---------------------------------- image --------------------------------- */

const IMAGE_CHIPS: { key: string; items: string[] }[] = [
  { key: "action", items: ["standing", "running", "reading a book", "holding a lantern", "sleeping", "mid-jump", "dancing", "drinking coffee"] },
  { key: "scene", items: ["in a snowy forest", "neon-lit alley", "desert at dusk", "by a rainy cafe window", "on a beach at sunrise", "in a cozy library", "cyberpunk city street", "floating in space"] },
  { key: "lighting", items: ["golden hour", "blue hour", "studio softbox", "neon rim light", "volumetric god rays", "candlelight", "dramatic shadows", "moonlight"] },
  { key: "style", items: ["photorealistic, 8k", "oil painting", "watercolor", "anime style", "3D render, octane", "cyberpunk art", "pixel art, 16-bit", "minimalist flat design"] },
  { key: "camera", items: ["85mm portrait", "macro extreme detail", "wide-angle 16mm", "aerial view, drone", "low angle shot", "top-down flat lay", "fisheye", "shallow depth of field"] },
  { key: "params", items: ["--ar 16:9", "--ar 9:16", "--ar 1:1", "--ar 3:2", "--ar 4:5", "--stylize 250", "--stylize 750", "--no text", "--no watermark"] },
];

const CHIP_KEYS = ["action", "scene", "lighting", "style", "camera", "params"] as const;

const IMAGE_COLORS: Record<string, string> = {
  subject: "text-brand-300",
  action: "text-accent-300",
  scene: "text-emerald-300",
  lighting: "text-amber-300",
  style: "text-rose-300",
  camera: "text-blue-300",
  params: "text-slate-400",
};

function buildImagePrompt(subject: string, chips: Record<string, string[]>) {
  const segs: { key: string; text: string }[] = [];
  const s = subject.trim();
  if (s) segs.push({ key: "subject", text: s });
  for (const g of IMAGE_CHIPS) {
    const items = chips[g.key] ?? [];
    if (items.length) segs.push({ key: g.key, text: items.join(", ") });
  }
  return segs;
}

/* --------------------------------- component -------------------------------- */

export default function PromptBuilder({ lang }: { lang: Lang }) {
  const c = t(lang);
  const [tab, setTab] = useState<TabKey>("general");
  const [values, setValues] = useState<Record<string, string>>({});
  const [chips, setChips] = useState<Record<string, string[]>>({});
  const [copied, setCopied] = useState(false);

  const TABS: { key: TabKey; label: string; icon: typeof Wand2 }[] = [
    { key: "general", label: c.builder.tabs.general, icon: MessageSquareText },
    { key: "coding", label: c.builder.tabs.coding, icon: Code2 },
    { key: "image", label: c.builder.tabs.image, icon: ImageIcon },
  ];

  const fields = tab === "general" ? generalFields(c) : codingFields(c);

  const segments = useMemo(() => {
    if (tab === "image") return buildImagePrompt(values.subject ?? "", chips);
    return [];
  }, [tab, values, chips]);

  const finalPrompt = useMemo(() => {
    if (tab === "image") {
      return segments.map((s) => s.text).join(", ");
    }
    return buildStructuredPrompt(fields, values, lang);
  }, [tab, fields, values, segments, lang]);

  function reset() {
    setValues({});
    setChips({});
  }

  function toggleChip(group: string, item: string) {
    setChips((prev) => {
      const cur = prev[group] ?? [];
      return {
        ...prev,
        [group]: cur.includes(item) ? cur.filter((x) => x !== item) : [...cur, item],
      };
    });
  }

  async function copyPrompt() {
    if (!finalPrompt.trim()) return;
    await navigator.clipboard.writeText(finalPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="space-y-8">
      {/* tabs */}
      <div className="flex flex-wrap gap-2.5">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            title={t.key === "general" ? c.builder.tabs.generalDesc : t.key === "coding" ? c.builder.tabs.codingDesc : c.builder.tabs.imageDesc}
            className={cn(
              "relative flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors",
              tab === t.key
                ? "text-white border-accent-400/50"
                : "text-slate-400 border-white/10 hover:text-white hover:border-white/25"
            )}
          >
            {tab === t.key && (
              <motion.span
                layoutId="builder-tab"
                className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-l from-brand-600/30 to-accent-500/20"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <t.icon className={cn("size-4.5", tab === t.key ? "text-accent-300" : "text-slate-500")} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* inputs */}
        <div className="glass rounded-2xl p-6 sm:p-7 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.28 }}
              className="space-y-5"
            >
              {tab !== "image" ? (
                fields.map((f) => (
                  <div key={f.key}>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-black text-slate-200">
                      {f.label}
                      {f.optional && (
                        <span className="text-[10px] font-bold text-slate-500">({c.builder.optional})</span>
                      )}
                    </label>
                    {f.type === "text" ? (
                      <input
                        value={values[f.key] ?? ""}
                        onChange={(e) => setValues((p) => ({ ...p, [f.key]: e.target.value }))}
                        placeholder={f.hint}
                        className="field"
                      />
                    ) : (
                      <textarea
                        value={values[f.key] ?? ""}
                        onChange={(e) => setValues((p) => ({ ...p, [f.key]: e.target.value }))}
                        placeholder={f.hint}
                        rows={3}
                        className="field resize-none leading-7"
                      />
                    )}
                  </div>
                ))
              ) : (
                <>
                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-black text-slate-200">
                      {c.builder.imageSubject}
                    </label>
                    <input
                      dir="ltr"
                      value={values.subject ?? ""}
                      onChange={(e) => setValues((p) => ({ ...p, subject: e.target.value }))}
                      placeholder={c.builder.imageSubjectHint}
                      className="field code-ltr !text-sm"
                    />
                    <p className="mt-2 text-[11px] text-slate-500 leading-6">{c.builder.imageNote}</p>
                  </div>
                  {IMAGE_CHIPS.map((g, gi) => (
                    <div key={g.key}>
                      <p className="mb-2 text-sm font-black text-slate-200">
                        {c.builder.chips[CHIP_KEYS[gi]]}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {g.items.map((it) => {
                          const active = (chips[g.key] ?? []).includes(it);
                          return (
                            <button
                              key={it}
                              onClick={() => toggleChip(g.key, it)}
                              dir="ltr"
                              className={cn(
                                "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all",
                                active
                                  ? "border-accent-400/60 bg-accent-500/15 text-accent-200"
                                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white hover:border-white/30"
                              )}
                            >
                              {it}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <p className="text-[11px] text-slate-500 leading-6 max-w-[60%]">
              {tab === "image" ? c.builder.hintImage : c.builder.hintStructured}
            </p>
            <button
              onClick={reset}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-rose-400 transition-colors"
            >
              <RotateCcw className="size-3.5" />
              {c.builder.clearAll}
            </button>
          </div>
        </div>

        {/* preview */}
        <div className="lg:sticky lg:top-28 h-fit">
          <div className="glass rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
              <span className="text-xs font-bold text-slate-300">
                {c.builder.preview} — {TABS.find((t) => t.key === tab)?.label}
              </span>
              <button
                onClick={copyPrompt}
                disabled={!finalPrompt.trim()}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-all",
                  finalPrompt.trim()
                    ? "border-accent-400/40 bg-accent-500/10 text-accent-300 hover:bg-accent-500/20"
                    : "border-white/10 text-slate-600 cursor-not-allowed"
                )}
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-400" />
                    {c.builder.copied}
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    {c.builder.copyPrompt}
                  </>
                )}
              </button>
            </div>

            <div className="p-5 min-h-[300px]">
              {tab === "image" ? (
                <AnimatePresence mode="wait">
                  <motion.p
                    key={finalPrompt}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    dir="ltr"
                    className="text-sm leading-9 text-left font-mono"
                  >
                    {segments.length === 0 ? (
                      <span className="text-slate-600">{c.builder.emptyImage}</span>
                    ) : (
                      segments.map((s, i) => (
                        <span key={i} className={IMAGE_COLORS[s.key]}>
                          {s.text}
                          {i < segments.length - 1 && <span className="text-slate-600">, </span>}
                        </span>
                      ))
                    )}
                  </motion.p>
                </AnimatePresence>
              ) : (
                <div dir={lang === "fa" ? "rtl" : "ltr"} className={cn("space-y-3", lang === "fa" ? "text-right" : "text-left")}>
                  {finalPrompt.trim() ? (
                    finalPrompt.split("\n\n").map((block, i) => {
                      const [head, ...rest] = block.split("\n");
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <div className="text-[11px] font-black text-accent-400" dir="ltr">
                            {head}
                          </div>
                          <pre className="mt-1 whitespace-pre-wrap text-[13px] leading-7 text-slate-300">
                            {rest.join("\n")}
                          </pre>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="grid place-items-center h-full text-center py-16">
                      <div>
                        <Wand2 className="size-8 mx-auto text-slate-700" />
                        <p className="mt-3 text-sm text-slate-500 leading-7 whitespace-pre-line">
                          {c.builder.emptyStructured}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-white/10 px-5 py-3.5 text-[11px] text-slate-500 leading-6">
              {tab === "image" ? c.builder.footerImage : c.builder.footerStructured}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
