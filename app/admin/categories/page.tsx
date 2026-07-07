import Link from "next/link";
import { createCategoryAction, deleteCategoryAction } from "@/actions/categories";
import { listCategories } from "@/repositories";

export default async function CategoriesPage() {
  const categories = await listCategories();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Kategori</p>
          <h1 className="text-3xl font-semibold text-white">CRUD Kategori</h1>
        </div>
        <Link href="/admin" className="text-sm font-medium text-cyan-200">
          ← Kembali ke dashboard
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">Tambah kategori</h2>
          <form action={createCategoryAction} className="mt-4 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-300" htmlFor="name">
                Nama kategori
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <button className="rounded-full bg-cyan-400/20 px-4 py-2 text-sm font-medium text-cyan-100">
              Simpan
            </button>
          </form>
        </section>

        <section className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">Daftar kategori</h2>
          <ul className="mt-4 space-y-3">
            {categories.map((category) => (
              <li key={category.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/40 p-3">
                <div>
                  <p className="font-medium text-slate-100">{category.name}</p>
                  <p className="text-sm text-slate-400">/{category.slug}</p>
                </div>
                <form action={deleteCategoryAction}>
                  <input type="hidden" name="id" value={category.id} />
                  <button className="rounded-full border border-rose-400/30 px-3 py-1.5 text-sm font-medium text-rose-200">
                    Hapus
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
