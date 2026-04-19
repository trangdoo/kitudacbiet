"use client";

import { useEffect, useState } from "react";
import { adsService, type PublicAd } from "@/services/ads";
import { cn } from "@/lib/cn";

type Props = {
  name: string;
  className?: string;
  fallback?: React.ReactNode;
};

export function AdSlot({ name, className, fallback = null }: Props) {
  const [ad, setAd] = useState<PublicAd | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "empty">("loading");

  useEffect(() => {
    let cancelled = false;
    adsService
      .forSlot(name)
      .then((res) => {
        if (cancelled) return;
        if (!res.ad) {
          setState("empty");
        } else {
          setAd(res.ad);
          setState("ready");
        }
      })
      .catch(() => !cancelled && setState("empty"));
    return () => {
      cancelled = true;
    };
  }, [name]);

  if (state === "loading") {
    return <div className={cn("h-24 rounded-lg bg-slate-100 animate-pulse", className)} />;
  }
  if (state === "empty" || !ad) return <>{fallback}</>;

  const trackedLink = `/api/ads/click?id=${ad.id}`;

  if (ad.type === "image" && ad.imageUrl) {
    return (
      <a
        href={trackedLink}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("block overflow-hidden rounded-lg border border-[color:var(--border)]", className)}
        data-slot={name}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ad.imageUrl} alt={ad.title} className="w-full h-auto" />
      </a>
    );
  }

  if (ad.type === "html" && ad.html) {
    return (
      <div
        className={cn("rounded-lg border border-[color:var(--border)] bg-white p-3", className)}
        data-slot={name}
        dangerouslySetInnerHTML={{ __html: ad.html }}
      />
    );
  }

  return null;
}
