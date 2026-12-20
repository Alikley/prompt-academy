import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** Lightweight connectivity probe — shown in Settings. */
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    const url = process.env.DATABASE_URL ?? "";
    const engine = url.startsWith("mysql") ? "tidb" : "sqlite";
    return NextResponse.json({ ok: true, engine });
  } catch (e) {
    console.error("db-status error", e);
    return NextResponse.json({ ok: false, engine: null }, { status: 503 });
  }
}
