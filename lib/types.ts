export type LessonSection =
  | { type: "text"; paragraphs: string[] }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; variant: "tip" | "warning" | "info"; title: string; body: string }
  | {
      type: "comparison";
      title: string;
      bad: { title: string; body: string };
      good: { title: string; body: string };
      note?: string;
    }
  | { type: "codeBlock"; title?: string; body: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Lesson {
  slug: string;
  title: string;
  excerpt: string;
  minutes: number;
  sections: LessonSection[];
  quiz: QuizQuestion[];
}

export interface CourseModule {
  slug: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  lessons: Lesson[];
}
