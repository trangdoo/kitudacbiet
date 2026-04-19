import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminGuard";
import { sanitizeText } from "@/lib/sanitize";

export const runtime = "nodejs";

export async function GET() {
  const err = await assertAdmin();
  if (err) return err;
  const items = await prisma.character.findMany({
    orderBy: [{ category: "asc" }, { popularity: "desc" }],
    take: 1000,
  });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const err = await assertAdmin();
  if (err) return err;

  const body = await req.json();
  const char = String(body.char ?? "");
  if (!char) return NextResponse.json({ error: "Missing char" }, { status: 400 });

  const created = await prisma.character.create({
    data: {
      char,
      name: sanitizeText(String(body.name ?? char), 100),
      category: sanitizeText(String(body.category ?? "misc"), 100),
      tags: Array.isArray(body.tags) ? body.tags.map(String) : [],
      unicode: String(body.unicode ?? `U+${char.codePointAt(0)?.toString(16).toUpperCase()}`),
      popularity: Number(body.popularity ?? 0),
    },
  });
  return NextResponse.json({ character: created });
}
