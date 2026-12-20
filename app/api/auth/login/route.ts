import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyPassword, createSession } from "@/lib/auth";
import { getLang, isLang, setPrefsCookies } from "@/lib/prefs";
import { isThemeId, DEFAULT_THEME } from "@/lib/themes";
import { pick } from "@/lib/prefs";

const schema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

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

    const { email, password } = parsed.data;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.json(
        { error: pick(lang, "Wrong email or password", "ایمیل یا رمز عبور اشتباه است") },
        { status: 401 }
      );
    }

    // Sync the browser to this user's saved preferences
    const userLang = isLang(user.language) ? user.language : "en";
    const userTheme = isThemeId(user.theme) ? user.theme : DEFAULT_THEME;
    await setPrefsCookies(userLang, userTheme);

    await createSession(user.id);
    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, theme: userTheme, language: userLang },
    });
  } catch (e) {
    console.error("login error", e);
    return NextResponse.json(
      { error: pick(lang, "A server error occurred", "خطایی در سرور رخ داد") },
      { status: 500 }
    );
  }
}
