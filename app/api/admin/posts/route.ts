import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminGuard";
import { sanitizeHtml, sanitizeText } from "@/lib/sanitize";

export const runtime = "nodejs";

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const err = await assertAdmin();
  if (err) return err;
  const posts = await prisma.post.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items: posts });
}

export async function POST(req: Request) {
  const err = await assertAdmin();
  if (err) return err;

  const body = await req.json();
  const title = sanitizeText(String(body.title ?? ""), 300);
  if (!title) return NextResponse.json({ error: "Missing title" }, { status: 400 });

  const slug = body.slug ? slugify(String(body.slug)) : slugify(title);

  const post = await prisma.post.create({
    data: {
      title,
      slug,
      content: sanitizeHtml(String(body.content ?? "")),
      excerpt: sanitizeText(String(body.excerpt ?? ""), 400),
      thumbnail: body.thumbnail ? String(body.thumbnail) : null,
      category: sanitizeText(String(body.category ?? "general"), 100),
      tags: Array.isArray(body.tags) ? body.tags.map(String) : [],
      seoTitle: sanitizeText(String(body.seoTitle ?? title), 200),
      seoDescription: sanitizeText(String(body.seoDescription ?? ""), 300),
    },
  });

  return NextResponse.json({ post });
}
