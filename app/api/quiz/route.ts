import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";
import { getLang, pick } from "@/lib/prefs";

const schema = z.object({
  lessonSlug: z.string().min(1),
  score: z.number().int().min(0),
  total: z.number().int().min(1),
});

export async function POST(req: NextRequest) {
  const lang = await getLang();
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json(
      { error: pick(lang, "Please log in to save your score", "برای ذخیره نتیجه باید وارد شوید") },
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

  const { lessonSlug, score, total } = parsed.data;

  const result = await prisma.quizResult.create({
    data: { userId, lessonSlug, score, total },
  });

  return NextResponse.json({ ok: true, id: result.id, score, total }, { status: 201 });
}
