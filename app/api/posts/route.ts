import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const revalidate = 120;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const category = url.searchParams.get("category") ?? undefined;
  const take = Math.min(Number(url.searchParams.get("limit") ?? 20), 100);
  const skip = Math.max(Number(url.searchParams.get("skip") ?? 0), 0);

  const where = category ? { category } : {};
  const [items, total] = await Promise.all([
    prisma.post.findMany({
      where,
      take,
      skip,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        thumbnail: true,
        category: true,
        tags: true,
        createdAt: true,
      },
    }),
    prisma.post.count({ where }),
  ]);

  return NextResponse.json({ total, items });
}
