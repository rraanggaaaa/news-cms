import Link from "next/link";
import { listArticles, listCategories, getSiteSettings } from "@/repositories";

type ContentBlock = {
  type: string;
  props?: {
    text?: string;
    src?: string;
    alt?: string;
    color?: string;
    bold?: boolean;
    align?: string;
  };
};

function renderBlock(block: ContentBlock) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="text-3xl font-semibold leading-tight" style={{ color: block.props?.color || "#f8fafc" }}>
          {block.props?.text || "Judul"}
        </h2>
      );
    case "paragraph":
      return (
        <p
          className={`mt-4 text-lg leading-8 ${block.props?.bold ? "font-semibold" : "font-normal"}`}
          style={{ color: block.props?.color || "#f8fafc", textAlign: (block.props?.align as any) || "left" }}
        >
          {block.props?.text || "Tulis deskripsi di sini."}
        </p>
      );
    case "image":
      return (
        <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <img src={block.props?.src || "https://placehold.co/1200x700?text=Image"} alt={block.props?.alt || "Gambar"} className="h-auto w-full object-cover" />
        </div>
      );
    default:
      return null;
  }
}

export default async function HomePage() {
  const [articles, categories, siteSettings] = await Promise.all([
    listArticles(),
    listCategories(),
    getSiteSettings(),
  ]);

  const publishedArticles = articles.filter((article) => article.status === "published");
  const heroBlocks: ContentBlock[] = [
    { type: "heading", props: { text: siteSettings.siteName, color: "#f8fafc" } },
    { type: "paragraph", props: { text: siteSettings.siteDescription, color: "#e2e8f0" } },
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_30%),linear-gradient(135deg,_#020617_0%,_#0f172a_50%,_#111827_100%)] text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <p className="text-lg font-semibold text-white">{siteSettings.siteName}</p>
            <p className="text-sm text-slate-400">{siteSettings.siteDescription}</p>
          </div>
          <Link href="/admin/login" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-400/20">
            Login Admin
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="rounded-[30px] border border-white/10 bg-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-8">
          {heroBlocks.map((block, index) => (
            <div key={index}>{renderBlock(block)}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-10 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">Kategori</h2>
          <ul className="mt-4 space-y-3">
            {categories.map((category) => (
              <li key={category.id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-3 text-sm text-slate-200">
                {category.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">Artikel terbaru</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {publishedArticles.map((article) => (
              <article key={article.id} className="rounded-[20px] border border-white/10 bg-slate-950/40 p-6">
                <p className="text-sm text-slate-400">{article.status}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{article.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{article.excerpt || "Belum ada ringkasan."}</p>
                <Link href={`/articles/${article.slug}`} className="mt-4 inline-flex text-sm font-medium text-cyan-200">
                  Baca selengkapnya →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
