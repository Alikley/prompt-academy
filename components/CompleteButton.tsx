"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";

export default function CompleteButton({
  lessonSlug,
  moduleId,
  initialCompleted,
  lang,
}: {
  lessonSlug: string;
  moduleId: string;
  initialCompleted: boolean;
  lang: Lang;
}) {
  const c = t(lang);
  const [completed, setCompleted] = useState(initialCompleted);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    if (loading) return;
    setLoading(true);
    const next = !completed;
    setCompleted(next);
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonSlug, moduleId, completed: next }),
      });
    } catch {
      setCompleted(!next);
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl px-5 py-3 font-bold text-sm border transition-all",
        completed
          ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
          : "border-white/15 bg-white/5 text-slate-300 hover:border-accent-400/40 hover:text-white"
      )}
    >
      {loading ? (
        <Loader2 className="size-4.5 animate-spin" />
      ) : (
        <motion.span
          key={String(completed)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 16 }}
          className={cn(
            "grid place-items-center size-5 rounded-md border",
            completed
              ? "bg-emerald-400 border-emerald-400 text-emerald-950"
              : "border-slate-500 text-transparent"
          )}
        >
          <Check className="size-3.5" />
        </motion.span>
      )}
      {completed ? c.complete.read : c.complete.unread}
    </motion.button>
  );
}
