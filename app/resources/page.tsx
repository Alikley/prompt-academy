import type { Metadata } from "next";
import { ExternalLink, BookMarked, Globe2 } from "lucide-react";
import { SOURCES, SOURCE_TAGS } from "@/lib/content";
import { getLang } from "@/lib/prefs";
import { t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: t(lang).resources.metaTitle };
}

export default async function ResourcesPage() {
  const lang = await getLang();
  const c = t(lang);

  return (
    <div className="pt-28 pb-20 mx-auto max-w-4xl px-4 sm:px-6">
      <header className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold text-blue-300">
          <BookMarked className="size-3.5" />
          {c.resources.badge}
        </span>
        <h1 className="mt-5 text-3xl sm:text-4xl font-black leading-snug">
          {c.resources.titleA}
          <span className="gradient-text">{c.resources.titleB}</span>
          {c.resources.titleC}
        </h1>
        <p className="mt-4 leading-8 text-slate-300">{c.resources.subtitle}</p>
      </header>

      <div className="mt-12 space-y-5">
        {SOURCES.map((s) => {
          const tagKey = SOURCE_TAGS[s.descIndex] as "tagOfficial" | "tagCourse" | "tagDocs";
          return (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-6 flex items-start gap-5 group hover:border-accent-400/30 transition-all hover:-translate-y-0.5"
            >
              <span className="grid place-items-center size-12 shrink-0 rounded-xl bg-gradient-to-br from-brand-600/40 to-accent-500/30 border border-white/10">
                <Globe2 className="size-5 text-accent-300" />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-black group-hover:text-accent-300 transition-colors" dir="ltr">
                    {s.name}
                  </h2>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold text-slate-400">
                    {c.sources[tagKey]}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  {c.sources.descriptions[s.descIndex]}
                </p>
                <p
                  className="mt-2.5 text-[11px] text-accent-500/80 font-mono truncate flex items-center gap-1"
                  dir="ltr"
                >
                  {s.url}
                  <ExternalLink className="size-3 shrink-0" />
                </p>
              </div>
            </a>
          );
        })}
      </div>

      <div className="mt-12 glass rounded-2xl p-6 text-sm leading-8 text-slate-400">
        <b className="text-slate-200">{c.resources.tipTitle}</b> {c.resources.tipBody}
      </div>
    </div>
  );
}
