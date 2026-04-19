import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const revalidate = 120;

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  const post = await prisma.post.findUnique({ where: { slug: params.slug } });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const related = await prisma.post.findMany({
    where: { category: post.category, NOT: { id: post.id } },
    take: 4,
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, slug: true, excerpt: true, thumbnail: true },
  });

  return NextResponse.json({ post, related });
}
