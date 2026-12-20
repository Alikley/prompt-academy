import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft, Home, Clock3, ListChecks } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";
import { getLesson, getNeighbors, getModules } from "@/lib/content";
import { getLang } from "@/lib/prefs";
import { t } from "@/lib/i18n";
import { num } from "@/lib/utils";
import LessonContent from "@/components/LessonContent";
import Quiz from "@/components/Quiz";
import CompleteButton from "@/components/CompleteButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ module: string; lesson: string }>;
}): Promise<Metadata> {
  const [lang, { module: m, lesson: l }] = await Promise.all([getLang(), params]);
  const ref = getLesson(lang, m, l);
  return { title: ref?.lesson.title ?? t(lang).lesson.notFound };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ module: string; lesson: string }>;
}) {
  const lang = await getLang();
  const c = t(lang);
  const userId = await getSessionUserId();
  const { module: moduleSlug, lesson: lessonSlug } = await params;
  if (!userId) {
    redirect(`/login?next=/learn/${moduleSlug}/${lessonSlug}`);
  }

  const ref = getLesson(lang, moduleSlug, lessonSlug);
  if (!ref) notFound();

  const [progressRow] = await prisma.lessonProgress.findMany({
    where: { userId, lessonSlug },
    take: 1,
  });
  const bestQuiz = await prisma.quizResult.findFirst({
    where: { userId, lessonSlug },
    orderBy: { score: "desc" },
  });

  const { prev, next } = getNeighbors(lang, moduleSlug, lessonSlug);
  const courseModules = getModules(lang);
  const moduleIndex = courseModules.findIndex((m) => m.slug === moduleSlug);
  const moduleMeta = courseModules[moduleIndex];

  const rtl = lang === "fa";

  return (
    <div className="pt-28 pb-20 mx-auto max-w-3xl px-4 sm:px-6">
      {/* breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-semibold flex-wrap">
        <Link href="/learn" className="flex items-center gap-1 hover:text-accent-400 transition-colors">
          <Home className="size-3.5" />
          {c.nav.learn}
        </Link>
        <span className="text-slate-600">/</span>
        <span className="text-slate-400">{moduleMeta.title}</span>
        <span className="text-slate-600">/</span>
        <span className="text-slate-300">
          {num(ref.index + 1, lang)}.{ref.lesson.title}
        </span>
      </nav>

      {/* header */}
      <header className="mt-8">
        <span
          className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-l ${moduleMeta.gradient} px-3.5 py-1 text-[11px] font-black text-white`}
        >
          {c.lesson.moduleBadge} {num(moduleIndex + 1, lang)} — {moduleMeta.title}
        </span>
        <h1 className="mt-5 text-2xl sm:text-4xl font-black leading-snug">
          {num(ref.index + 1, lang)}. {ref.lesson.title}
        </h1>
        <p className="mt-4 text-slate-400 leading-8">{ref.lesson.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-bold text-slate-500">
          <span className="flex items-center gap-1.5">
            <Clock3 className="size-4 text-accent-400" />
            {c.lesson.minutesMeta}: ~{num(ref.lesson.minutes, lang)}
            {lang === "fa" ? " دقیقه" : " min"}
          </span>
          <span className="flex items-center gap-1.5">
            <ListChecks className="size-4 text-brand-400" />
            {c.lesson.quizMeta}: {num(ref.lesson.quiz.length, lang)}
          </span>
        </div>
        <div className="mt-5 h-px bg-gradient-to-l from-transparent via-white/15 to-transparent" />
      </header>

      {/* content */}
      <article className="mt-10">
        <LessonContent sections={ref.lesson.sections} lang={lang} />
      </article>

      {/* completion */}
      <div className="mt-14 pt-8 border-t border-white/10">
        <CompleteButton
          lessonSlug={lessonSlug}
          moduleId={moduleSlug}
          initialCompleted={!!progressRow}
          lang={lang}
        />
      </div>

      <Quiz
        lessonSlug={lessonSlug}
        questions={ref.lesson.quiz}
        initialBest={bestQuiz ? bestQuiz.score : null}
        lang={lang}
      />

      {/* prev / next */}
      <nav className="mt-16 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/learn/${prev.moduleSlug}/${prev.lesson.slug}`}
            className="glass rounded-2xl p-5 hover:border-white/20 transition-all group"
          >
            <p className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
              <ChevronLeft className={`size-3.5 ${rtl ? "rotate-180" : ""}`} />
              {c.lesson.prev}
            </p>
            <p className="mt-2 text-sm font-black text-slate-300 group-hover:text-white transition-colors line-clamp-1">
              {prev.lesson.title}
            </p>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/learn/${next.moduleSlug}/${next.lesson.slug}`}
            className="glass rounded-2xl p-5 hover:border-white/20 transition-all group"
          >
            <p className="text-[11px] font-bold text-accent-400 flex items-center gap-1.5">
              {c.lesson.next}
              <ChevronLeft className={`size-3.5 ${rtl ? "" : "rotate-180"}`} />
            </p>
            <p className="mt-2 text-sm font-black text-slate-200 group-hover:text-white transition-colors line-clamp-1">
              {next.lesson.title}
            </p>
          </Link>
        ) : (
          <Link
            href="/learn"
            className="glass rounded-2xl p-5 hover:border-white/20 transition-all group"
          >
            <p className="text-[11px] font-bold text-accent-400 flex items-center gap-1.5">
              {c.lesson.finish}
              <ChevronLeft className={`size-3.5 ${rtl ? "" : "rotate-180"}`} />
            </p>
            <p className="mt-2 text-sm font-black text-slate-200 group-hover:text-white transition-colors">
              {c.lesson.backToDashboard}
            </p>
          </Link>
        )}
      </nav>
    </div>
  );
}
