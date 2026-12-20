"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, RotateCcw, Send, XCircle, Trophy } from "lucide-react";
import type { QuizQuestion } from "@/lib/types";
import { cn, num } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";

export default function Quiz({
  lessonSlug,
  questions,
  initialBest,
  lang,
}: {
  lessonSlug: string;
  questions: QuizQuestion[];
  initialBest: number | null;
  lang: Lang;
}) {
  const c = t(lang);
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number | null>(initialBest);

  const allAnswered = answers.every((a) => a !== null);

  function select(qi: number, oi: number) {
    if (submitted) return;
    setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)));
  }

  async function submit() {
    if (!allAnswered) return;
    const s = answers.reduce((acc, a, i) => acc + (a === questions[i].answer ? 1 : 0), 0);
    setScore(s);
    setSubmitted(true);
    if (best === null || s > best) setBest(s);
    fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonSlug, score: s, total: questions.length }),
    }).catch(() => {});
  }

  function retry() {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
    setScore(0);
  }

  const percent = Math.round((score / questions.length) * 100);

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-xl font-black flex items-center gap-2.5">
          <span className="grid place-items-center size-9 rounded-xl bg-amber-500/15 border border-amber-400/30">
            <Trophy className="size-4.5 text-amber-400" />
          </span>
          {c.quiz.title}
        </h2>
        {best !== null && (
          <span className="text-xs font-bold text-slate-400">
            {c.quiz.best}{" "}
            <span className="text-emerald-400">
              {num(best, lang)} / {num(questions.length, lang)}
            </span>
          </span>
        )}
      </div>

      <div className="mt-7 space-y-6">
        {questions.map((q, qi) => {
          const picked = answers[qi];
          return (
            <motion.div
              key={qi}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              className="glass rounded-2xl p-6"
            >
              <p className="font-black leading-8">
                <span className="text-accent-400 font-mono ml-1">{num(qi + 1, lang)}.</span>{" "}
                {q.q}
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((op, oi) => {
                  let state = "idle";
                  if (submitted) {
                    if (oi === q.answer) state = "correct";
                    else if (oi === picked) state = "wrong";
                  } else if (picked === oi) state = "picked";
                  return (
                    <button
                      key={oi}
                      onClick={() => select(qi, oi)}
                      disabled={submitted}
                      className={cn(
                        "text-start rounded-xl border px-4 py-3 text-sm leading-7 transition-all",
                        state === "idle" &&
                          "border-white/10 bg-white/[0.03] hover:border-accent-400/40 hover:bg-white/[0.06] text-slate-300",
                        state === "picked" &&
                          "border-accent-400/60 bg-accent-500/10 text-white",
                        state === "correct" &&
                          "border-emerald-400/60 bg-emerald-500/10 text-emerald-200",
                        state === "wrong" &&
                          "border-rose-400/60 bg-rose-500/10 text-rose-200"
                      )}
                    >
                      {op}
                    </button>
                  );
                })}
              </div>
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="overflow-hidden"
                  >
                    <p
                      className={cn(
                        "mt-4 flex items-start gap-2 text-[13px] leading-7",
                        picked === q.answer ? "text-emerald-300" : "text-amber-300"
                      )}
                    >
                      {picked === q.answer ? (
                        <CheckCircle2 className="size-4.5 shrink-0 mt-1" />
                      ) : (
                        <XCircle className="size-4.5 shrink-0 mt-1" />
                      )}
                      {q.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div key="submit" className="mt-8 flex justify-center">
            <button
              onClick={submit}
              disabled={!allAnswered}
              className={cn(
                "btn-primary !px-8",
                !allAnswered && "opacity-40 cursor-not-allowed"
              )}
            >
              <Send className="size-4.5" />
              {c.quiz.submit}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
              "mt-8 rounded-2xl border p-8 text-center",
              percent >= 67
                ? "border-emerald-400/30 bg-emerald-500/[0.07]"
                : "border-amber-400/30 bg-amber-500/[0.07]"
            )}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
              className="text-5xl font-black gradient-text"
            >
              {num(score, lang)} / {num(questions.length, lang)}
            </motion.div>
            <p className="mt-3 font-bold text-slate-200">
              {percent === 100
                ? c.quiz.perfect
                : percent >= 67
                ? c.quiz.good
                : c.quiz.ok}
            </p>
            <button onClick={retry} className="btn-ghost mt-6 !py-2.5 text-sm">
              <RotateCcw className="size-4" />
              {c.quiz.retry}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
