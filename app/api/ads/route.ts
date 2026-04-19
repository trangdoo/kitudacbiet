import { NextResponse } from "next/server";
import { pickAdForSlot, trackView } from "@/lib/adEngine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const slot = url.searchParams.get("slot");
  const mode = (url.searchParams.get("mode") as "random" | "top") ?? "random";
  if (!slot) return NextResponse.json({ error: "Missing slot" }, { status: 400 });

  const ad = await pickAdForSlot(slot, mode);
  if (!ad) return NextResponse.json({ ad: null });

  // Fire-and-forget view tracking
  trackView(ad.id).catch(() => {});

  return NextResponse.json({
    ad: {
      id: ad.id,
      title: ad.title,
      type: ad.type,
      imageUrl: ad.imageUrl,
      link: ad.link,
      script: ad.script,
      html: ad.html,
    },
  });
}
