import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";
import { getModules, totalLessons, allLessons } from "@/lib/content";
import { getLang } from "@/lib/prefs";
import { t } from "@/lib/i18n";
import { num } from "@/lib/utils";
import ProgressRing from "@/components/ProgressRing";
import LearnGrid from "@/components/LearnGrid";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: t(lang).learn.metaTitle };
}

export default async function LearnPage() {
  const lang = await getLang();
  const c = t(lang);
  const userId = await getSessionUserId();
  if (!userId) redirect("/login?next=/learn");

  const total = totalLessons(lang);
  const courseModules = getModules(lang);
  const lessons = allLessons(lang);

  const [user, progressRows, quizRows] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { name: true } }),
    prisma.lessonProgress.findMany({ where: { userId } }),
    prisma.quizResult.findMany({
      where: { userId },
      orderBy: { score: "desc" },
    }),
  ]);

  const completedSet = new Set(progressRows.map((r) => r.lessonSlug));
  const bestByLesson = new Map<string, { score: number; total: number }>();
  for (const q of quizRows) {
    if (!bestByLesson.has(q.lessonSlug)) {
      bestByLesson.set(q.lessonSlug, { score: q.score, total: q.total });
    }
  }

  const percent = Math.round((completedSet.size / total) * 100);
  const nextUp = lessons.find((l) => !completedSet.has(l.lesson.slug));

  const moduleStats = courseModules.map((m) => {
    const done = m.lessons.filter((l) => completedSet.has(l.slug)).length;
    return {
      slug: m.slug,
      title: m.title,
      description: m.description,
      icon: m.icon,
      gradient: m.gradient,
      done,
      total: m.lessons.length,
      percent: Math.round((done / m.lessons.length) * 100),
      lessons: m.lessons.map((l) => ({
        slug: l.slug,
        title: l.title,
        excerpt: l.excerpt,
        minutes: l.minutes,
        completed: completedSet.has(l.slug),
        best: bestByLesson.get(l.slug) ?? null,
      })),
    };
  });

  return (
    <div className="pt-28 pb-20 mx-auto max-w-6xl px-4 sm:px-6">
      <header className="glass rounded-3xl p-8 sm:p-10 relative overflow-hidden">
        <div className="absolute -top-16 -left-16 size-56 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 size-56 rounded-full bg-accent-500/15 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <p className="text-sm text-slate-400">
              {c.learn.welcome.replace("{name}", user?.name ?? "")}
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-black">
              {c.learn.titleA}
              <span className="gradient-text">{c.learn.titleB}</span>
              {c.learn.titleC}
            </h1>
            <p className="mt-3 text-slate-300 leading-8 max-w-xl text-sm sm:text-base">
              {completedSet.size === 0
                ? c.learn.startSubtitle
                : c.learn.continueSubtitle
                    .replace("{done}", num(completedSet.size, lang))
                    .replace("{total}", num(total, lang))}
            </p>
            {nextUp && (
              <Link
                href={`/learn/${nextUp.moduleSlug}/${nextUp.lesson.slug}`}
                className="btn-primary mt-6"
              >
                {completedSet.size === 0 ? c.learn.startLesson : c.learn.continueLesson}
              </Link>
            )}
          </div>
          <div className="shrink-0">
            <ProgressRing percent={percent} label={c.learn.progressLabel} size={130} />
          </div>
        </div>
      </header>

      <LearnGrid modules={moduleStats} lang={lang} />
    </div>
  );
}
