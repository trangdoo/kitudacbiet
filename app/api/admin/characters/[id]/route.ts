import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminGuard";
import { sanitizeText } from "@/lib/sanitize";

export const runtime = "nodejs";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const err = await assertAdmin();
  if (err) return err;
  const body = await req.json();
  const data: Record<string, unknown> = {};
  if (body.char !== undefined) data.char = String(body.char);
  if (body.name !== undefined) data.name = sanitizeText(body.name, 100);
  if (body.category !== undefined) data.category = sanitizeText(body.category, 100);
  if (body.tags !== undefined) data.tags = Array.isArray(body.tags) ? body.tags.map(String) : [];
  if (body.unicode !== undefined) data.unicode = String(body.unicode);
  if (body.popularity !== undefined) data.popularity = Number(body.popularity);
  const character = await prisma.character.update({ where: { id: params.id }, data });
  return NextResponse.json({ character });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const err = await assertAdmin();
  if (err) return err;
  await prisma.character.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
