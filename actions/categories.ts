"use server";

import { revalidatePath } from "next/cache";
import { createCategory, deleteCategory } from "@/repositories";

export async function createCategoryAction(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) return;

  await createCategory({ name });
  revalidatePath("/admin/categories");
  revalidatePath("/");
}

export async function deleteCategoryAction(formData: FormData) {
  const id = String(formData.get("id") || "").trim();
  if (!id) return;

  await deleteCategory(id);
  revalidatePath("/admin/categories");
  revalidatePath("/");
}
