import { api } from "./api";

export type GeneratedName = { name: string; style: string };
export type GenerateResponse = {
  input: string;
  count: number;
  results: GeneratedName[];
};

export const generatorService = {
  generate: (input: string, limit = 60) =>
    api.post<GenerateResponse>("/api/generate", { input, limit }),
  random: (limit = 60) =>
    api.post<GenerateResponse>("/api/generate", { random: true, limit }),
};
