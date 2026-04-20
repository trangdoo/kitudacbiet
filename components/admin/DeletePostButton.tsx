"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeletePostButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onDelete = async () => {
    if (!confirm("Xoá bài viết này? Hành động không hoàn tác.")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      router.refresh();
    } catch {
      alert("Xoá thất bại — thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={loading}
      className="text-xs font-semibold text-red-600 transition-colors hover:text-red-700 disabled:opacity-50"
    >
      {loading ? "..." : "Xoá"}
    </button>
  );
}
