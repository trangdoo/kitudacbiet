import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdForm } from "@/components/admin/AdForm";

export const metadata = { title: "Sửa quảng cáo — Admin" };
export const dynamic = "force-dynamic";

function toDateInput(d: Date | null | undefined): string {
  if (!d) return "";
  const iso = new Date(d).toISOString();
  return iso.slice(0, 10);
}

export default async function EditAdPage({
  params,
}: {
  params: { id: string };
}) {
  const ad = await prisma.ad.findUnique({
    where: { id: params.id },
    include: { placements: true },
  });
  if (!ad) notFound();

  return (
    <AdForm
      initial={{
        id: ad.id,
        title: ad.title,
        type: ad.type as "image" | "script" | "html",
        imageUrl: ad.imageUrl ?? "",
        link: ad.link ?? "",
        script: ad.script ?? "",
        html: ad.html ?? "",
        isActive: ad.isActive,
        startDate: toDateInput(ad.startDate),
        endDate: toDateInput(ad.endDate),
        priority: ad.priority,
        slotIds: ad.placements.map((p) => p.slotId),
      }}
    />
  );
}
