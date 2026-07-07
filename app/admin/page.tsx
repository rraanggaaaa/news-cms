import Link from "next/link";
import { listArticles, listCategories, getSiteSettings } from "@/repositories";

export default async function AdminDashboardPage() {
    const [articles, categories, siteSettings] = await Promise.all([
        listArticles(),
        listCategories(),
        getSiteSettings(),
    ]);

    return (
        <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10">
            {/* Header */}
            <div className="rounded-[28px] border border-white/10 bg-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
                            Dashboard
                        </p>
                        <h1 className="text-3xl font-semibold text-white">
                            Selamat datang di admin panel
                        </h1>
                    </div>
                    <Link
                        href="/"
                        className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100"
                    >
                        Lihat website
                    </Link>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                    <p className="text-sm text-slate-300">Site</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {siteSettings.siteName}
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">
                        {siteSettings.siteDescription}
                    </p>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                    <p className="text-sm text-slate-300">Kategori</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {categories.length}
                    </h2>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                    <p className="text-sm text-slate-300">Artikel</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {articles.length}
                    </h2>
                </div>
            </div>

            {/* Bottom Sections */}
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                {/* Quick Actions */}
                <section className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-white">Aksi cepat</h2>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/admin/categories"
                            className="rounded-full bg-cyan-400/20 px-4 py-2 text-sm font-medium text-cyan-100"
                        >
                            Kelola Kategori
                        </Link>
                        <Link
                            href="/admin/articles"
                            className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200"
                        >
                            Kelola Artikel
                        </Link>
                    </div>
                </section>

                {/* Latest Articles */}
                <section className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                    <h2 className="text-xl font-semibold text-white">Artikel terbaru</h2>
                    <ul className="mt-4 space-y-3">
                        {articles.slice(0, 4).map((article) => (
                            <li
                                key={article.id}
                                className="rounded-2xl border border-white/10 bg-slate-950/40 p-3"
                            >
                                <p className="font-medium text-slate-100">{article.title}</p>
                                <p className="text-sm text-slate-400">{article.status}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </main>
    );
}