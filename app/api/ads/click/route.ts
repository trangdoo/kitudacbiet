import { NextResponse } from "next/server";
import { trackClick } from "@/lib/adEngine";
import { prisma } from "@/lib/prisma";
import { isSafeUrl } from "@/lib/sanitize";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const ad = await prisma.ad.findUnique({ where: { id } });
  if (!ad) return NextResponse.json({ error: "Ad not found" }, { status: 404 });

  trackClick(ad.id).catch(() => {});

  if (ad.link && isSafeUrl(ad.link)) {
    return NextResponse.redirect(ad.link);
  }
  return NextResponse.json({ ok: true });
}
