import type { Metadata } from "next";
import Link from "next/link";
import PromptBuilder from "@/components/PromptBuilder";
import { getLang } from "@/lib/prefs";
import { t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: t(lang).builder.metaTitle };
}

export default async function BuilderPage() {
  const lang = await getLang();
  const c = t(lang);
  const anatomyModule = lang === "fa" ? "آناتومی پرامپت" : "Prompt Anatomy";
  const imageModule = lang === "fa" ? "پرامپت تصویری" : "Image Prompts";

  return (
    <div className="pt-28 pb-20 mx-auto max-w-6xl px-4 sm:px-6">
      <header className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold text-rose-300">
          {c.builder.badge}
        </span>
        <h1 className="mt-5 text-3xl sm:text-4xl font-black leading-snug">
          {c.builder.titleA}
          <span className="gradient-text">{c.builder.titleB}</span>
        </h1>
        <p className="mt-4 leading-8 text-slate-300">{c.builder.subtitle}</p>
      </header>

      <div className="mt-10">
        <PromptBuilder lang={lang} />
      </div>

      <div className="mt-10 glass rounded-2xl p-6 text-sm leading-8 text-slate-400">
        <b className="text-slate-200">{c.builder.reminderTitle}</b>
        {c.builder.reminderBody}
        <Link href="/learn/anatomy/six-parts" className="font-bold text-accent-300 hover:text-accent-400 transition-colors">
          {c.builder.reminderLinkA}
        </Link>
        {c.builder.reminderLinkB}
        <Link href="/learn/image/image-formula" className="font-bold text-rose-300 hover:text-rose-400 transition-colors">
          {c.builder.reminderLinkC}
        </Link>
        {c.builder.reminderLinkD.replace(".", "")}
        {" ("}
        {anatomyModule}
        {" / "}
        {imageModule}
        {")"}
      </div>
    </div>
  );
}
