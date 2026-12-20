import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import LoginForm from "@/components/LoginForm";
import { getSessionUserId } from "@/lib/auth";
import { getLang } from "@/lib/prefs";
import { totalLessons } from "@/lib/content";
import { t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: t(lang).auth.loginMeta };
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const lang = await getLang();
  const c = t(lang);
  const userId = await getSessionUserId();
  if (userId) redirect("/learn");

  const { next } = await searchParams;

  return (
    <AuthShell
      lang={lang}
      totalLessons={totalLessons(lang)}
      title={c.auth.loginTitle}
      subtitle={c.auth.loginSubtitle}
      footer={
        <>
          {c.auth.noAccount}{" "}
          <Link
            href={next ? `/register?next=${encodeURIComponent(next)}` : "/register"}
            className="font-bold text-accent-400 hover:text-accent-300"
          >
            {c.auth.registerLink}
          </Link>
        </>
      }
    >
      <LoginForm next={next} lang={lang} />
    </AuthShell>
  );
}
