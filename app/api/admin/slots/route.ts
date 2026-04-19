import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminGuard";

export const runtime = "nodejs";

export async function GET() {
  const err = await assertAdmin();
  if (err) return err;
  const slots = await prisma.adSlot.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json({ items: slots });
}

export async function POST(req: Request) {
  const err = await assertAdmin();
  if (err) return err;
  const body = await req.json();
  const slot = await prisma.adSlot.create({
    data: {
      name: String(body.name ?? "").toUpperCase(),
      description: String(body.description ?? ""),
    },
  });
  return NextResponse.json({ slot });
}
