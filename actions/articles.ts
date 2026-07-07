"use server";

import { revalidatePath } from "next/cache";
import { createArticle, deleteArticle } from "@/repositories";

export async function createArticleAction(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const categoryId = String(formData.get("categoryId") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const status = String(formData.get("status") || "draft").trim();

  if (!title) return;

  await createArticle({
    title,
    excerpt,
    categoryId,
    content,
    status,
  });

  revalidatePath("/admin/articles");
  revalidatePath("/");
}

export async function deleteArticleAction(formData: FormData) {
  const id = String(formData.get("id") || "").trim();
  if (!id) return;

  await deleteArticle(id);
  revalidatePath("/admin/articles");
  revalidatePath("/");
}
