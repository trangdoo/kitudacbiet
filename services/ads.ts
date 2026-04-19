import { api } from "./api";

export type PublicAd = {
  id: string;
  title: string;
  type: "image" | "script" | "html" | string;
  imageUrl: string | null;
  link: string | null;
  script: string | null;
  html: string | null;
};

export const adsService = {
  forSlot: (slot: string) =>
    api.get<{ ad: PublicAd | null }>(`/api/ads?slot=${encodeURIComponent(slot)}`),
};
