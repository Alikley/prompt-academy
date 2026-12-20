import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";
import { isLang, pick, setPrefsCookies, getLang } from "@/lib/prefs";
import { isThemeId } from "@/lib/themes";
import type { Lang } from "@/lib/i18n";

const schema = z.object({
  theme: z.enum(["violet", "emerald", "rose", "amber", "ocean", "cyan"]).optional(),
  language: z.enum(["en", "fa"]).optional(),
});

/**
 * Save appearance preferences.
 * Guests: stored in cookies only. Logged-in users: also persisted to their account.
 */
export async function POST(req: NextRequest) {
  const lang = await getLang();
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: pick(lang, "Invalid input", "ورودی نامعتبر است") },
        { status: 400 }
      );
    }

    const { theme, language } = parsed.data;
    const nextLang: Lang = isLang(language) ? language : lang;
    const nextTheme = theme && isThemeId(theme) ? theme : undefined;

    const userId = await getSessionUserId();
    if (userId && (nextTheme || isLang(language))) {
      await prisma.user.update({
        where: { id: userId },
        data: {
          ...(nextTheme ? { theme: nextTheme } : {}),
          ...(isLang(language) ? { language: nextLang } : {}),
        },
      });
    }

    // Cookies are the rendering source of truth; set current values (keep existing theme if not provided)
    const currentThemeCookie = req.cookies.get("theme")?.value;
    const themeToSet = nextTheme ?? (isThemeId(currentThemeCookie) ? currentThemeCookie : "violet");
    await setPrefsCookies(nextLang, themeToSet);

    return NextResponse.json({ ok: true, theme: themeToSet, language: nextLang });
  } catch (e) {
    console.error("prefs error", e);
    return NextResponse.json(
      { error: pick(lang, "A server error occurred", "خطایی در سرور رخ داد") },
      { status: 500 }
    );
  }
}
