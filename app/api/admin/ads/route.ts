import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminGuard";
import { sanitizeHtml, sanitizeText, isSafeUrl } from "@/lib/sanitize";

export const runtime = "nodejs";

export async function GET() {
  const err = await assertAdmin();
  if (err) return err;
  const ads = await prisma.ad.findMany({
    orderBy: { createdAt: "desc" },
    include: { stats: true, placements: { include: { slot: true } } },
  });
  return NextResponse.json({ items: ads });
}

export async function POST(req: Request) {
  const err = await assertAdmin();
  if (err) return err;

  const body = await req.json();
  const type = String(body.type ?? "image");
  if (!["image", "script", "html"].includes(type)) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  const link = body.link ? String(body.link) : null;
  if (link && !isSafeUrl(link)) {
    return NextResponse.json({ error: "Invalid link URL" }, { status: 400 });
  }

  const ad = await prisma.ad.create({
    data: {
      title: sanitizeText(String(body.title ?? ""), 200),
      type,
      imageUrl: body.imageUrl ? String(body.imageUrl) : null,
      link,
      script: body.script ? sanitizeHtml(String(body.script)).slice(0, 5000) : null,
      html: body.html ? sanitizeHtml(String(body.html)).slice(0, 5000) : null,
      isActive: body.isActive ?? true,
      startDate: body.startDate ? new Date(body.startDate) : null,
      endDate: body.endDate ? new Date(body.endDate) : null,
      priority: Number(body.priority ?? 0),
    },
  });

  // Optional: attach to slots
  if (Array.isArray(body.slotIds)) {
    await prisma.adPlacement.createMany({
      data: body.slotIds.map((slotId: string) => ({ adId: ad.id, slotId })),
    });
  }

  return NextResponse.json({ ad });
}
