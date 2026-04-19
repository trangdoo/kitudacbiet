import { api } from "./api";

export type Character = {
  id: string;
  char: string;
  name: string;
  category: string;
  tags: string[];
  unicode: string;
  popularity: number;
  createdAt: string;
};

export const charactersService = {
  list: (params: { category?: string; limit?: number; skip?: number } = {}) => {
    const qs = new URLSearchParams();
    if (params.category) qs.set("category", params.category);
    if (params.limit) qs.set("limit", String(params.limit));
    if (params.skip) qs.set("skip", String(params.skip));
    return api.get<{ total: number; items: Character[] }>(
      `/api/characters${qs.toString() ? "?" + qs : ""}`
    );
  },
  search: (q: string) =>
    api.get<{ total: number; items: Character[] }>(
      `/api/search?q=${encodeURIComponent(q)}`
    ),
};
