import Link from "next/link";
import { Sparkles, GitBranch, ExternalLink } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  const c = t(lang);
  return (
    <footer className="border-t border-white/10 bg-[#04050d] mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-xl bg-gradient-to-br from-brand-600 to-accent-500">
                <Sparkles className="size-4 text-white" />
              </span>
              <span className="font-extrabold text-lg">
                {lang === "fa" ? (
                  <>آکادمی <span className="gradient-text">پرامپت</span></>
                ) : (
                  <>Prompt <span className="gradient-text">Academy</span></>
                )}
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-400 max-w-xs">{c.footer.desc}</p>
          </div>

          <div>
            <h3 className="font-bold text-slate-200 mb-4">{c.footer.quickLinks}</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/learn" className="hover:text-accent-400 transition-colors">
                  {c.footer.links.learn}
                </Link>
              </li>
              <li>
                <Link href="/builder" className="hover:text-accent-400 transition-colors">
                  {c.footer.links.builder}
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-accent-400 transition-colors">
                  {c.footer.links.resources}
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-accent-400 transition-colors">
                  {c.footer.links.settings}
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-accent-400 transition-colors">
                  {c.footer.links.register}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-200 mb-4">{c.footer.official}</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href="https://learnprompting.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-400 transition-colors inline-flex items-center gap-1.5"
                >
                  Learn Prompting <ExternalLink className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.promptingguide.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-400 transition-colors inline-flex items-center gap-1.5"
                >
                  Prompting Guide <ExternalLink className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://docs.midjourney.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-400 transition-colors inline-flex items-center gap-1.5"
                >
                  Midjourney Docs <ExternalLink className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>{c.footer.copyright}</p>
          <a
            href="https://github.com/Alikley/prompt-academy"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-accent-400 transition-colors"
          >
            <GitBranch className="size-3.5" />
            {c.footer.github}
          </a>
        </div>
      </div>
    </footer>
  );
}
