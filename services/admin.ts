import { api } from "./api";
import type { Character } from "./characters";
import type { PostDetail } from "./posts";

export type AdminAd = {
  id: string;
  title: string;
  type: string;
  imageUrl: string | null;
  link: string | null;
  script: string | null;
  html: string | null;
  isActive: boolean;
  startDate: string | null;
  endDate: string | null;
  priority: number;
  createdAt: string;
  stats?: { views: number; clicks: number } | null;
  placements?: Array<{ id: string; slot: { id: string; name: string } }>;
};

export type AdminSlot = { id: string; name: string; description: string };

export const adminService = {
  // Ads
  listAds: () => api.get<{ items: AdminAd[] }>("/api/admin/ads"),
  createAd: (payload: Partial<AdminAd> & { slotIds?: string[] }) =>
    api.post<{ ad: AdminAd }>("/api/admin/ads", payload),
  updateAd: (id: string, payload: Partial<AdminAd> & { slotIds?: string[] }) =>
    api.patch<{ ad: AdminAd }>(`/api/admin/ads/${id}`, payload),
  deleteAd: (id: string) => api.del<{ ok: true }>(`/api/admin/ads/${id}`),

  // Slots
  listSlots: () => api.get<{ items: AdminSlot[] }>("/api/admin/slots"),
  createSlot: (payload: { name: string; description: string }) =>
    api.post<{ slot: AdminSlot }>("/api/admin/slots", payload),

  // Posts
  listPosts: () => api.get<{ items: PostDetail[] }>("/api/admin/posts"),
  createPost: (payload: Partial<PostDetail>) =>
    api.post<{ post: PostDetail }>("/api/admin/posts", payload),
  updatePost: (id: string, payload: Partial<PostDetail>) =>
    api.patch<{ post: PostDetail }>(`/api/admin/posts/${id}`, payload),
  deletePost: (id: string) => api.del<{ ok: true }>(`/api/admin/posts/${id}`),

  // Characters
  listCharacters: () => api.get<{ items: Character[] }>("/api/admin/characters"),
  createCharacter: (payload: Partial<Character>) =>
    api.post<{ character: Character }>("/api/admin/characters", payload),
  updateCharacter: (id: string, payload: Partial<Character>) =>
    api.patch<{ character: Character }>(`/api/admin/characters/${id}`, payload),
  deleteCharacter: (id: string) => api.del<{ ok: true }>(`/api/admin/characters/${id}`),

  // Stats
  stats: () =>
    api.get<{
      stats: Array<{
        id: string;
        adId: string;
        views: number;
        clicks: number;
        ad: { title: string; isActive: boolean };
      }>;
      totals: { ads: number; posts: number; characters: number };
    }>("/api/admin/stats"),
};
