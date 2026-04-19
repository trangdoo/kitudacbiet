import { api } from "./api";

export type PostSummary = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  thumbnail: string | null;
  category: string;
  tags: string[];
  createdAt: string;
};

export type PostDetail = PostSummary & {
  content: string;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
};

export const postsService = {
  list: (params: { category?: string; limit?: number; skip?: number } = {}) => {
    const qs = new URLSearchParams();
    if (params.category) qs.set("category", params.category);
    if (params.limit) qs.set("limit", String(params.limit));
    if (params.skip) qs.set("skip", String(params.skip));
    return api.get<{ total: number; items: PostSummary[] }>(
      `/api/posts${qs.toString() ? "?" + qs : ""}`
    );
  },
  detail: (slug: string) =>
    api.get<{ post: PostDetail; related: PostSummary[] }>(`/api/posts/${slug}`),
};
