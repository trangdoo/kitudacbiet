import { NextResponse } from "next/server";
import { generateNames, randomName } from "@/lib/generator";
import { rateLimit, clientKey } from "@/lib/rateLimit";
import { sanitizeText } from "@/lib/sanitize";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const rl = rateLimit(`gen:${clientKey(req)}`, { max: 60, windowMs: 60_000 });
  if (!rl.ok) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: { input?: string; random?: boolean; limit?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const raw = body.random ? randomName() : body.input ?? "";
  const input = sanitizeText(raw, 50);
  if (!input) return NextResponse.json({ error: "Empty input" }, { status: 400 });

  // Merge user-defined font maps from DB.
  const dbFonts = await prisma.fontMap.findMany();
  const extraFonts = Object.fromEntries(
    dbFonts.map((f) => [f.name, f.mapping as Record<string, string>])
  );

  const results = generateNames(input, {
    extraFonts,
    limit: Math.min(body.limit ?? 60, 200),
  });

  return NextResponse.json({ input, count: results.length, results });
}
