import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, createSession } from "@/lib/auth";
import { getLang, getTheme, pick } from "@/lib/prefs";

const schema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(72),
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

    const { name, email, password } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        {
          error: pick(
            lang,
            "This email is already registered. Please log in.",
            "این ایمیل قبلاً ثبت شده است. وارد شوید."
          ),
        },
        { status: 409 }
      );
    }

    // Carry the guest's chosen theme/language into the new account
    const [theme, locale] = await Promise.all([getTheme(), Promise.resolve(lang)]);

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { name, email, passwordHash, theme, language: locale },
      select: { id: true, name: true, email: true },
    });

    await createSession(user.id);
    return NextResponse.json({ user }, { status: 201 });
  } catch (e) {
    console.error("register error", e);
    return NextResponse.json(
      { error: pick(lang, "A server error occurred", "خطایی در سرور رخ داد") },
      { status: 500 }
    );
  }
}
