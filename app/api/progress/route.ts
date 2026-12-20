import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";
import { getLang, pick } from "@/lib/prefs";

const schema = z.object({
  lessonSlug: z.string().min(1),
  moduleId: z.string().min(1),
  completed: z.boolean(),
});

export async function POST(req: NextRequest) {
  const lang = await getLang();
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json(
      { error: pick(lang, "Please log in to save progress", "برای ذخیره پیشرفت باید وارد شوید") },
      { status: 401 }
    );
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: pick(lang, "Invalid input", "ورودی نامعتبر است") },
      { status: 400 }
    );
  }

  const { lessonSlug, moduleId, completed } = parsed.data;

  if (completed) {
    await prisma.lessonProgress.upsert({
      where: { userId_lessonSlug: { userId, lessonSlug } },
      update: { completedAt: new Date() },
      create: { userId, lessonSlug, moduleId },
    });
  } else {
    await prisma.lessonProgress.deleteMany({ where: { userId, lessonSlug } });
  }

  return NextResponse.json({ ok: true, lessonSlug, completed });
}
