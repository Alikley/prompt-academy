import type { Metadata } from "next";
import { getLang } from "@/lib/prefs";
import { t } from "@/lib/i18n";
import WelcomeClient from "@/components/WelcomeClient";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: t(lang).welcome.metaTitle };
}

export default async function WelcomePage() {
  const lang = await getLang();
  return <WelcomeClient lang={lang} />;
}
