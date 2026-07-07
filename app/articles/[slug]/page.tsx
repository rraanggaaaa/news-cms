import Link from "next/link";
import { notFound } from "next/navigation";
import { listArticles } from "@/repositories";
import { VisitorCounter } from "@/components/visitor-counter";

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

export async function generateStaticParams() {
  const articles = await listArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articles = await listArticles();
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const blocks = Array.isArray(article.content) ? (article.content as ContentBlock[]) : [];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_30%),linear-gradient(135deg,_#020617_0%,_#0f172a_50%,_#111827_100%)] px-4 py-8 text-slate-100 sm:px-6 sm:py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <Link href="/" className="text-sm font-medium text-cyan-200">
          ← Kembali ke homepage
        </Link>
        <article className="rounded-[32px] border border-white/10 bg-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{article.status}</p>
            <VisitorCounter articleId={article.id} />
          </div>
          <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">{article.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">{article.excerpt}</p>
          <div className="mt-8 space-y-4">
            {blocks.map((block, index) => (
              <div key={index}>{renderBlock(block)}</div>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
