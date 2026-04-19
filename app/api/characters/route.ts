import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const revalidate = 60; // ISR-friendly

export async function GET(req: Request) {
  const url = new URL(req.url);
  const category = url.searchParams.get("category") ?? undefined;
  const take = Math.min(Number(url.searchParams.get("limit") ?? 200), 500);
  const skip = Math.max(Number(url.searchParams.get("skip") ?? 0), 0);

  const where = category ? { category } : {};
  const [items, total] = await Promise.all([
    prisma.character.findMany({
      where,
      take,
      skip,
      orderBy: [{ popularity: "desc" }, { createdAt: "desc" }],
    }),
    prisma.character.count({ where }),
  ]);

  return NextResponse.json({ total, items });
}
