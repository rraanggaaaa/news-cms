async function requestJson(path: string, init?: RequestInit) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || "http://https://news.rraanggaaaa.my.id"}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Request failed");
  }

  return res.json();
}

export type Article = {
  id: string;
  category_id: string | null;
  title: string;
  slug: string;
  excerpt: string | null;
  thumbnail: string | null;
  content: unknown;
  status: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
};

export type SiteSettings = {
  siteName: string;
  siteDescription: string;
  favicon: string;
  logo: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function listArticles() {
  try {
    const data = await requestJson("/api/articles");
    return (data || []) as Article[];
  } catch (error) {
    console.error("listArticles error", error);
    return [] as Article[];
  }
}

export async function listCategories() {
  try {
    const data = await requestJson("/api/categories");
    return (data || []) as Category[];
  } catch (error) {
    console.error("listCategories error", error);
    return [] as Category[];
  }
}

export async function getSiteSettings() {
  try {
    const data = await requestJson("/api/site-settings");
    return {
      siteName: data?.site_name || "News CMS",
      siteDescription: data?.site_description || "Sebuah CMS sederhana untuk berita",
      favicon: data?.favicon || "",
      logo: data?.logo || "",
    } as SiteSettings;
  } catch (error) {
    console.error("getSiteSettings error", error);
    return {
      siteName: "News CMS",
      siteDescription: "Sebuah CMS sederhana untuk berita",
      favicon: "",
      logo: "",
    } as SiteSettings;
  }
}

export async function createCategory(input: { name: string }) {
  try {
    return await requestJson("/api/categories", {
      method: "POST",
      body: JSON.stringify({ name: input.name }),
    });
  } catch (error) {
    console.error("createCategory error", error);
    return null;
  }
}

export async function deleteCategory(id: string) {
  try {
    return await requestJson(`/api/categories?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("deleteCategory error", error);
    return null;
  }
}

export async function createArticle(input: {
  title: string;
  excerpt?: string;
  categoryId?: string;
  content?: string;
  status?: string;
}) {
  try {
    return await requestJson("/api/articles", {
      method: "POST",
      body: JSON.stringify({
        title: input.title,
        excerpt: input.excerpt,
        categoryId: input.categoryId,
        content: input.content,
        status: input.status,
      }),
    });
  } catch (error) {
    console.error("createArticle error", error);
    return null;
  }
}

export async function deleteArticle(id: string) {
  try {
    return await requestJson(`/api/articles?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("deleteArticle error", error);
    return null;
  }
}
