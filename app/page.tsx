import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import AnatomySection from "@/components/landing/AnatomySection";
import Marquee from "@/components/landing/Marquee";
import Features from "@/components/landing/Features";
import Curriculum, { type CurriculumModule } from "@/components/landing/Curriculum";
import CtaSection from "@/components/landing/CtaSection";
import { allLessons, getModules } from "@/lib/content";
import { getLang } from "@/lib/prefs";

export default async function Home() {
  const lang = await getLang();
  const modules = getModules(lang);
  const totalMinutes = allLessons(lang).reduce((a, l) => a + l.lesson.minutes, 0);

  const curriculumData: CurriculumModule[] = modules.map((m) => ({
    slug: m.slug,
    title: m.title,
    description: m.description,
    icon: m.icon,
    gradient: m.gradient,
    minutes: m.lessons.reduce((a, l) => a + l.minutes, 0),
    lessons: m.lessons.map((l) => ({ slug: l.slug, title: l.title })),
  }));

  return (
    <>
      <Hero lang={lang} />
      <Stats lessons={curriculumData.reduce((a, m) => a + m.lessons.length, 0)} techniques={12} minutes={totalMinutes} lang={lang} />
      <AnatomySection lang={lang} />
      <Marquee lang={lang} />
      <Features lang={lang} />
      <Curriculum modules={curriculumData} lang={lang} />
      <CtaSection lang={lang} />
    </>
  );
}
