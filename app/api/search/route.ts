import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic"; // search is SSR per spec

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  if (!q) return NextResponse.json({ items: [], total: 0 });

  const items = await prisma.character.findMany({
    where: {
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { category: { contains: q, mode: "insensitive" } },
        { tags: { has: q.toLowerCase() } },
        { char: { equals: q } },
      ],
    },
    take: 100,
    orderBy: { popularity: "desc" },
  });

  return NextResponse.json({ items, total: items.length });
}
