import type { CourseModule, Lesson } from "../types";
import type { Lang } from "../i18n";
import { moduleBasics } from "./fa/module-basics";
import { moduleAnatomy } from "./fa/module-anatomy";
import { moduleTechniques } from "./fa/module-techniques";
import { moduleCoding } from "./fa/module-coding";
import { modulePython } from "./fa/module-python";
import { moduleJava } from "./fa/module-java";
import { moduleGo } from "./fa/module-go";
import { moduleNextjs } from "./fa/module-nextjs";
import { moduleImage } from "./fa/module-image";
import { moduleMastery } from "./fa/module-mastery";
import { moduleBasics as moduleBasicsEn } from "./en/module-basics";
import { moduleAnatomy as moduleAnatomyEn } from "./en/module-anatomy";
import { moduleTechniques as moduleTechniquesEn } from "./en/module-techniques";
import { moduleCoding as moduleCodingEn } from "./en/module-coding";
import { modulePython as modulePythonEn } from "./en/module-python";
import { moduleJava as moduleJavaEn } from "./en/module-java";
import { moduleGo as moduleGoEn } from "./en/module-go";
import { moduleNextjs as moduleNextjsEn } from "./en/module-nextjs";
import { moduleImage as moduleImageEn } from "./en/module-image";
import { moduleMastery as moduleMasteryEn } from "./en/module-mastery";

const faModules: CourseModule[] = [
  moduleBasics,
  moduleAnatomy,
  moduleTechniques,
  moduleCoding,
  modulePython,
  moduleJava,
  moduleGo,
  moduleNextjs,
  moduleImage,
  moduleMastery,
];

const enModules: CourseModule[] = [
  moduleBasicsEn,
  moduleAnatomyEn,
  moduleTechniquesEn,
  moduleCodingEn,
  modulePythonEn,
  moduleJavaEn,
  moduleGoEn,
  moduleNextjsEn,
  moduleImageEn,
  moduleMasteryEn,
];

export function getModules(lang: Lang): CourseModule[] {
  return lang === "fa" ? faModules : enModules;
}

export interface LessonRef {
  moduleSlug: string;
  moduleTitle: string;
  gradient: string;
  lesson: Lesson;
  index: number;
  globalIndex: number;
}

export function allLessons(lang: Lang): LessonRef[] {
  const modules = getModules(lang);
  return modules.flatMap((m, mi) =>
    m.lessons.map((lesson, li) => ({
      moduleSlug: m.slug,
      moduleTitle: m.title,
      gradient: m.gradient,
      lesson,
      index: li,
      globalIndex: modules.slice(0, mi).reduce((acc, x) => acc + x.lessons.length, 0) + li,
    }))
  );
}

export function totalLessons(lang: Lang) {
  return getModules(lang).reduce((acc, m) => acc + m.lessons.length, 0);
}

export function getLesson(lang: Lang, moduleSlug: string, lessonSlug: string): LessonRef | null {
  return (
    allLessons(lang).find(
      (l) => l.moduleSlug === moduleSlug && l.lesson.slug === lessonSlug
    ) ?? null
  );
}

export function getNeighbors(lang: Lang, moduleSlug: string, lessonSlug: string) {
  const list = allLessons(lang);
  const i = list.findIndex(
    (l) => l.moduleSlug === moduleSlug && l.lesson.slug === lessonSlug
  );
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? list[i - 1] : null,
    next: i < list.length - 1 ? list[i + 1] : null,
  };
}

export interface Source {
  name: string;
  url: string;
  /** index into dict.sources.descriptions / tags in lib/i18n.ts */
  descIndex: number;
}

/** Official & reference sources — descriptions/tags live in lib/i18n.ts so they stay bilingual. */
export const SOURCES: Source[] = [
  {
    name: "OpenAI — Prompt Engineering Guide",
    url: "https://developers.openai.com/api/docs/guides/prompt-engineering",
    descIndex: 0,
  },
  {
    name: "Anthropic — Prompting Best Practices",
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
    descIndex: 1,
  },
  {
    name: "Anthropic — Best Practices for Prompt Engineering",
    url: "https://claude.com/resources/articles/best-practices-for-prompt-engineering",
    descIndex: 2,
  },
  {
    name: "Learn Prompting",
    url: "https://learnprompting.org",
    descIndex: 3,
  },
  {
    name: "Prompting Guide (DAIR.AI)",
    url: "https://www.promptingguide.ai",
    descIndex: 4,
  },
  {
    name: "Midjourney Docs",
    url: "https://docs.midjourney.com",
    descIndex: 5,
  },
];

export const SOURCE_TAGS = ["tagOfficial", "tagOfficial", "tagOfficial", "tagCourse", "tagCourse", "tagDocs"] as const;
