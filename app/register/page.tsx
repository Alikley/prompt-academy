import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import RegisterForm from "@/components/RegisterForm";
import { getSessionUserId } from "@/lib/auth";
import { getLang } from "@/lib/prefs";
import { totalLessons } from "@/lib/content";
import { t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: t(lang).auth.registerMeta };
}

export default async function RegisterPage({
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
      title={c.auth.registerTitle}
      subtitle={c.auth.registerSubtitle}
      footer={
        <>
          {c.auth.haveAccount}{" "}
          <Link
            href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}
            className="font-bold text-accent-400 hover:text-accent-300"
          >
            {c.auth.loginLink}
          </Link>
        </>
      }
    >
      <RegisterForm next={next} lang={lang} />
    </AuthShell>
  );
}
