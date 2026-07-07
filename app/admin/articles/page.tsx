import Link from "next/link";
import { createArticleAction, deleteArticleAction } from "@/actions/articles";
import { listArticles, listCategories } from "@/repositories";
import { ArticleContentBuilder } from "@/components/article-content-builder";

export default async function ArticlesPage() {
  const [articles, categories] = await Promise.all([listArticles(), listCategories()]);

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Artikel</p>
          <h1 className="text-3xl font-semibold text-white">Builder halaman artikel</h1>
        </div>
        <Link href="/admin" className="text-sm font-medium text-cyan-200">
          ← Kembali ke dashboard
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">Tambah artikel</h2>
          <form action={createArticleAction} className="mt-4 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-300" htmlFor="title">
                Judul
              </label>
              <input id="title" name="title" required className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300" htmlFor="excerpt">
                Ringkasan
              </label>
              <textarea id="excerpt" name="excerpt" rows={3} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300" htmlFor="categoryId">
                Kategori
              </label>
              <select id="categoryId" name="categoryId" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100">
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300" htmlFor="status">
                Status
              </label>
              <select id="status" name="status" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Susun konten halaman
              </label>
              <ArticleContentBuilder initialContent='[{"type":"heading","props":{"text":"Judul halaman","color":"#f8fafc"}},{"type":"paragraph","props":{"text":"Tambahkan teks, gambar, dan struktur halaman Anda di sini.","color":"#f8fafc"}}]' />
            </div>
            <button className="rounded-full bg-cyan-400/20 px-4 py-2 text-sm font-medium text-cyan-100">
              Simpan artikel
            </button>
          </form>
        </section>

        <section className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">Daftar artikel</h2>
          <ul className="mt-4 space-y-3">
            {articles.map((article) => (
              <li key={article.id} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-100">{article.title}</p>
                    <p className="text-sm text-slate-400">{article.status}</p>
                  </div>
                  <form action={deleteArticleAction}>
                    <input type="hidden" name="id" value={article.id} />
                    <button className="rounded-full border border-rose-400/30 px-3 py-1.5 text-sm font-medium text-rose-200">
                      Hapus
                    </button>
                  </form>
                </div>
                <p className="text-sm text-slate-400">{article.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
