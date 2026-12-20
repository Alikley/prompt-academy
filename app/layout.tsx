import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSessionUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getLang, getTheme } from "@/lib/prefs";
import { t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const c = t(lang);
  return {
    title: {
      default: `${c.brand} — ${lang === "fa" ? "آموزش استاندارد پرامپت‌نویسی" : "Learn prompt engineering, the standard way"}`,
      template: `%s | ${c.brand}`,
    },
    description:
      lang === "fa"
        ? "آموزش تعاملی و استاندارد پرامپت‌نویسی: ساختار پرامپت، تکنیک‌های حرفه‌ای، پرامپت برای کدنویسی (Python، Java، Go، Next.js) و طراحی تصویر — بر پایه‌ی راهنماهای رسمی OpenAI و Anthropic."
        : "Interactive, standards-based prompt engineering course: prompt anatomy, professional techniques, coding prompts for Python, Java, Go and Next.js, plus image design prompts — built on the official OpenAI and Anthropic guides.",
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [lang, theme, userId] = await Promise.all([getLang(), getTheme(), getSessionUserId()]);
  let user: { name: string; email: string } | null = null;
  if (userId) {
    user = await prisma.user.findUnique({
      where: { id: userId },
      select: { name: true, email: true },
    });
  }

  return (
    <html
      lang={lang}
      dir={lang === "fa" ? "rtl" : "ltr"}
      data-theme={theme}
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5/index.min.css"
        />
        <Navbar user={user} lang={lang} theme={theme} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
