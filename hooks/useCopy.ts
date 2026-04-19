"use client";

import { useCallback } from "react";
import { useToast } from "@/store/toast";

export function useCopy() {
  const push = useToast((s) => s.push);
  return useCallback(
    async (text: string, label = "Đã copy") => {
      try {
        await navigator.clipboard.writeText(text);
        push(label, "success");
      } catch {
        push("Không thể copy", "error");
      }
    },
    [push]
  );
}
