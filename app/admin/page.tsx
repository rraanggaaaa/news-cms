import Link from "next/link";
import {
    listArticles,
    listCategories,
    getSiteSettings,
} from "@/repositories";
import {
    FiHome,
    FiGrid,
    FiFileText,
    FiExternalLink,
    FiTrendingUp,
    FiClock,
    FiPlusCircle,
    FiSettings,
} from "react-icons/fi";

export default async function AdminDashboardPage() {
    const [articles, categories, siteSettings] = await Promise.all([
        listArticles(),
        listCategories(),
        getSiteSettings(),
    ]);

    // Hitung statistik tambahan
    const publishedArticles = articles.filter((a: any) => a.status === "published");
    const draftArticles = articles.filter((a: any) => a.status === "draft");

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
            <div className="mx-auto max-w-7xl space-y-6">
                {/* Header dengan Greeting */}
                <div className="flex flex-col gap-4 rounded-2xl bg-white/5 p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <div className="rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 p-3">
                            <FiHome className="text-2xl text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">
                                Selamat datang kembali!
                            </h1>
                            <p className="text-sm text-slate-400">
                               Admin
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-5 py-2.5 text-sm font-medium text-cyan-300 transition-all hover:bg-cyan-500/30"
                    >
                        <FiExternalLink className="text-cyan-300" />
                        Lihat Website
                    </Link>
                </div>

                {/* Statistik Utama */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        icon={<FiFileText className="text-2xl text-blue-400" />}
                        label="Total Artikel"
                        value={articles.length}
                        subtitle={`${publishedArticles.length} dipublikasi`}
                        gradient="from-blue-500/20 to-cyan-500/20"
                    />
                    <StatCard
                        icon={<FiGrid className="text-2xl text-purple-400" />}
                        label="Kategori"
                        value={categories.length}
                        subtitle="Semua kategori"
                        gradient="from-purple-500/20 to-pink-500/20"
                    />
                    <StatCard
                        icon={<FiTrendingUp className="text-2xl text-emerald-400" />}
                        label="Dipublikasi"
                        value={publishedArticles.length}
                        subtitle="Artikel aktif"
                        gradient="from-emerald-500/20 to-teal-500/20"
                    />
                    <StatCard
                        icon={<FiClock className="text-2xl text-amber-400" />}
                        label="Draft"
                        value={draftArticles.length}
                        subtitle="Perlu ditinjau"
                        gradient="from-amber-500/20 to-orange-500/20"
                    />
                </div>

                {/* Konten Utama */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Aksi Cepat */}
                    <div className="lg:col-span-1">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                                <FiPlusCircle className="text-cyan-400" />
                                Aksi Cepat
                            </h2>
                            <div className="space-y-3">
                                <QuickAction
                                    href="/admin/articles/create"
                                    icon={<FiFileText />}
                                    label="Buat Artikel Baru"
                                    description="Tulis konten baru"
                                    color="cyan"
                                />
                                <QuickAction
                                    href="/admin/categories/create"
                                    icon={<FiGrid />}
                                    label="Tambah Kategori"
                                    description="Kelola kategori"
                                    color="purple"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Artikel Terbaru */}
                    <div className="lg:col-span-2">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-white">
                                    📝 Artikel Terbaru
                                </h2>
                                <Link
                                    href="/admin/articles"
                                    className="text-sm text-cyan-400 hover:text-cyan-300"
                                >
                                    Lihat semua →
                                </Link>
                            </div>
                            <div className="space-y-3">
                                {articles.slice(0, 5).map((article: any) => (
                                    <ArticleItem
                                        key={article.id}
                                        title={article.title}
                                        status={article.status}
                                        category={article.categories?.name}
                                        date={article.created_at}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// Komponen Pendukung
// ============================================

function StatCard({
    icon,
    label,
    value,
    subtitle,
    gradient,
}: {
    icon: React.ReactNode;
    label: string;
    value: number;
    subtitle: string;
    gradient: string;
}) {
    return (
        <div
            className={`rounded-2xl bg-gradient-to-br ${gradient} border border-white/10 p-6 backdrop-blur-sm transition-all hover:scale-[1.02] hover:border-white/20`}
        >
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-slate-400">{label}</p>
                    <p className="mt-1 text-3xl font-bold text-white">{value}</p>
                    <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
                </div>
                <div className="rounded-full bg-white/10 p-2.5">{icon}</div>
            </div>
        </div>
    );
}

function QuickAction({
    href,
    icon,
    label,
    description,
    color,
}: {
    href: string;
    icon: React.ReactNode;
    label: string;
    description: string;
    color: "cyan" | "purple" | "slate";
}) {
    const colors = {
        cyan: "hover:border-cyan-400/50 hover:bg-cyan-400/10",
        purple: "hover:border-purple-400/50 hover:bg-purple-400/10",
        slate: "hover:border-slate-400/50 hover:bg-slate-400/10",
    };

    return (
        <Link
            href={href}
            className={`flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 p-3 transition-all ${colors[color]}`}
        >
            <div className="text-slate-400">{icon}</div>
            <div className="flex-1">
                <p className="text-sm font-medium text-white">{label}</p>
                <p className="text-xs text-slate-500">{description}</p>
            </div>
            <span className="text-slate-600">→</span>
        </Link>
    );
}

function ArticleItem({
    title,
    status,
    category,
    date,
}: {
    title: string;
    status: string;
    category: string;
    date: string;
}) {
    const statusColor =
        status === "published" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400";

    return (
        <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-4 transition-all hover:border-white/20">
            <div className="flex-1">
                <p className="font-medium text-white">{title}</p>
                <div className="mt-1 flex items-center gap-3">
                    <span className="text-xs text-slate-500">{category || "Uncategorized"}</span>
                    <span className="text-xs text-slate-600">•</span>
                    <span className="text-xs text-slate-500">
                        {new Date(date).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        })}
                    </span>
                </div>
            </div>
            <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${statusColor}`}
            >
                {status === "published" ? "Published" : "Draft"}
            </span>
        </div>
    );
}