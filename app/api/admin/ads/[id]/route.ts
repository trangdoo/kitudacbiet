import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminGuard";
import { sanitizeHtml, sanitizeText, isSafeUrl } from "@/lib/sanitize";

export const runtime = "nodejs";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const err = await assertAdmin();
  if (err) return err;

  const body = await req.json();
  const data: Record<string, unknown> = {};

  if (body.title !== undefined) data.title = sanitizeText(String(body.title), 200);
  if (body.type !== undefined) {
    if (!["image", "script", "html"].includes(body.type)) {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }
    data.type = body.type;
  }
  if (body.imageUrl !== undefined) data.imageUrl = body.imageUrl || null;
  if (body.link !== undefined) {
    if (body.link && !isSafeUrl(body.link)) {
      return NextResponse.json({ error: "Invalid link URL" }, { status: 400 });
    }
    data.link = body.link || null;
  }
  if (body.script !== undefined) data.script = body.script ? sanitizeHtml(body.script).slice(0, 5000) : null;
  if (body.html !== undefined) data.html = body.html ? sanitizeHtml(body.html).slice(0, 5000) : null;
  if (body.isActive !== undefined) data.isActive = Boolean(body.isActive);
  if (body.startDate !== undefined) data.startDate = body.startDate ? new Date(body.startDate) : null;
  if (body.endDate !== undefined) data.endDate = body.endDate ? new Date(body.endDate) : null;
  if (body.priority !== undefined) data.priority = Number(body.priority);

  const ad = await prisma.ad.update({ where: { id: params.id }, data });

  if (Array.isArray(body.slotIds)) {
    await prisma.adPlacement.deleteMany({ where: { adId: ad.id } });
    if (body.slotIds.length > 0) {
      await prisma.adPlacement.createMany({
        data: body.slotIds.map((slotId: string) => ({ adId: ad.id, slotId })),
      });
    }
  }

  return NextResponse.json({ ad });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const err = await assertAdmin();
  if (err) return err;
  await prisma.ad.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
