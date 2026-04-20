import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PostForm } from "@/components/admin/PostForm";

export const metadata = { title: "Sửa bài viết — Admin" };
export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: { id: string };
}) {
  const post = await prisma.post.findUnique({ where: { id: params.id } });
  if (!post) notFound();

  return (
    <PostForm
      initial={{
        id: post.id,
        title: post.title,
        slug: post.slug,
        category: post.category,
        tags: post.tags,
        excerpt: post.excerpt,
        thumbnail: post.thumbnail ?? "",
        content: post.content,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
      }}
    />
  );
}
