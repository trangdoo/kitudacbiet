import { prisma } from "./prisma";

export async function pickAdForSlot(slotName: string, mode: "random" | "top" = "random") {
  const slot = await prisma.adSlot.findUnique({ where: { name: slotName } });
  if (!slot) return null;

  const now = new Date();

  const placements = await prisma.adPlacement.findMany({
    where: { slotId: slot.id },
    include: { ad: true },
  });

  const candidates = placements
    .map((p) => p.ad)
    .filter((ad) => ad.isActive)
    .filter((ad) => !ad.startDate || ad.startDate <= now)
    .filter((ad) => !ad.endDate || ad.endDate >= now)
    .sort((a, b) => b.priority - a.priority);

  if (candidates.length === 0) return null;

  if (mode === "top") return candidates[0];

  // Weighted-random: top-priority ads get higher chance.
  const topPriority = candidates[0].priority;
  const topGroup = candidates.filter((a) => a.priority === topPriority);
  return topGroup[Math.floor(Math.random() * topGroup.length)];
}

export async function trackView(adId: string) {
  await prisma.adStats.upsert({
    where: { adId },
    update: { views: { increment: 1 } },
    create: { adId, views: 1, clicks: 0 },
  });
}

export async function trackClick(adId: string) {
  await prisma.adStats.upsert({
    where: { adId },
    update: { clicks: { increment: 1 } },
    create: { adId, views: 0, clicks: 1 },
  });
}
