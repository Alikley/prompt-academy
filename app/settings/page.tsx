import type { Metadata } from "next";
import Link from "next/link";
import { getSessionUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getLang, getTheme } from "@/lib/prefs";
import { t } from "@/lib/i18n";
import SettingsClient from "@/components/SettingsClient";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: t(lang).settings.metaTitle };
}

export default async function SettingsPage() {
  const lang = await getLang();
  const theme = await getTheme();
  const userId = await getSessionUserId();
  const user = userId
    ? await prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true },
      })
    : null;

  return <SettingsClient lang={lang} theme={theme} user={user} />;
}
