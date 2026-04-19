"use client";

import { create } from "zustand";
import type { GeneratedName } from "@/services/generator";

type GeneratorState = {
  input: string;
  results: GeneratedName[];
  loading: boolean;
  setInput: (v: string) => void;
  setResults: (r: GeneratedName[]) => void;
  setLoading: (v: boolean) => void;
};

export const useGenerator = create<GeneratorState>((set) => ({
  input: "",
  results: [],
  loading: false,
  setInput: (v) => set({ input: v }),
  setResults: (results) => set({ results }),
  setLoading: (loading) => set({ loading }),
}));
