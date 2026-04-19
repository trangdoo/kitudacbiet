import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminGuard";
import { sanitizeHtml, sanitizeText } from "@/lib/sanitize";

export const runtime = "nodejs";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const err = await assertAdmin();
  if (err) return err;

  const body = await req.json();
  const data: Record<string, unknown> = {};
  if (body.title !== undefined) data.title = sanitizeText(body.title, 300);
  if (body.slug !== undefined) data.slug = String(body.slug);
  if (body.content !== undefined) data.content = sanitizeHtml(body.content);
  if (body.excerpt !== undefined) data.excerpt = sanitizeText(body.excerpt, 400);
  if (body.thumbnail !== undefined) data.thumbnail = body.thumbnail || null;
  if (body.category !== undefined) data.category = sanitizeText(body.category, 100);
  if (body.tags !== undefined) data.tags = Array.isArray(body.tags) ? body.tags.map(String) : [];
  if (body.seoTitle !== undefined) data.seoTitle = sanitizeText(body.seoTitle, 200);
  if (body.seoDescription !== undefined) data.seoDescription = sanitizeText(body.seoDescription, 300);

  const post = await prisma.post.update({ where: { id: params.id }, data });
  return NextResponse.json({ post });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const err = await assertAdmin();
  if (err) return err;
  await prisma.post.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
