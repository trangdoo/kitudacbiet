import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminGuard";

export const runtime = "nodejs";

export async function GET() {
  const err = await assertAdmin();
  if (err) return err;
  const stats = await prisma.adStats.findMany({
    include: { ad: { select: { title: true, isActive: true } } },
    orderBy: { views: "desc" },
  });
  const [ads, posts, characters] = await Promise.all([
    prisma.ad.count(),
    prisma.post.count(),
    prisma.character.count(),
  ]);
  return NextResponse.json({ stats, totals: { ads, posts, characters } });
}
