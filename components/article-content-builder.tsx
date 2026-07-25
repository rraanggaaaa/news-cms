"use client";

import { useEffect, useMemo, useState } from "react";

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

const createBlock = (type: string): ContentBlock => {
  switch (type) {
    case "heading":
      return { type: "heading", props: { text: "Judul baru", color: "#f8fafc" } };
    case "paragraph":
      return { type: "paragraph", props: { text: "Tulis paragraf Anda di sini…", color: "#f8fafc", bold: false, align: "left" } };
    case "image":
      return { type: "image", props: { src: "https://placehold.co/1200x700?text=Image", alt: "Gambar" } };
    case "divider":
      return { type: "divider" };
    default:
      return { type: "paragraph", props: { text: "Tulis paragraf Anda di sini…", color: "#f8fafc" } };
  }
};

export function ArticleContentBuilder({ initialContent }: { initialContent?: string }) {
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);

  useEffect(() => {
    if (!initialContent) {
      setBlocks([{ type: "heading", props: { text: "Judul halaman", color: "#f8fafc" } }, { type: "paragraph", props: { text: "Tambahkan teks, gambar, dan struktur halaman Anda di sini.", color: "#f8fafc" } }]);
      return;
    }

    try {
      const parsed = JSON.parse(initialContent);
      if (Array.isArray(parsed)) {
        setBlocks(parsed as ContentBlock[]);
      } else {
        setBlocks([]);
      }
    } catch {
      setBlocks([]);
    }
  }, [initialContent]);

  const jsonValue = useMemo(() => JSON.stringify(blocks, null, 2), [blocks]);

  const updateBlock = (index: number, patch: Partial<ContentBlock>) => {
    setBlocks((current) => current.map((block, blockIndex) => (blockIndex === index ? { ...block, ...patch } : block)));
  };

  const updateProps = (index: number, patch: Record<string, unknown>) => {
    setBlocks((current) => current.map((block, blockIndex) => (blockIndex === index ? { ...block, props: { ...block.props, ...patch } } : block)));
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    setBlocks((current) => {
      const next = [...current];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const addBlock = (type: string, index?: number) => {
    const newBlock = createBlock(type);
    setBlocks((current) => {
      if (typeof index === "number") {
        const next = [...current];
        next.splice(index + 1, 0, newBlock);
        return next;
      }
      return [...current, newBlock];
    });
  };

  const removeBlock = (index: number) => {
    setBlocks((current) => current.filter((_, blockIndex) => blockIndex !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => addBlock("heading")} className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-100">
          + Heading
        </button>
        <button type="button" onClick={() => addBlock("paragraph")} className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-100">
          + Paragraph
        </button>
        <button type="button" onClick={() => addBlock("image")} className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-100">
          + Image
        </button>
        <button type="button" onClick={() => addBlock("divider")} className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-100">
          + Divider
        </button>
      </div>

      <div className="space-y-3">
        {blocks.map((block, index) => (
          <div key={`${block.type}-${index}`} className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-[0_10px_35px_rgba(0,0,0,0.22)] backdrop-blur-xl">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">{block.type}</p>
                <p className="text-xs text-slate-400">Blok {index + 1}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => moveBlock(index, -1)} className="rounded-lg border border-white/10 px-2 py-1 text-xs text-slate-200">↑</button>
                <button type="button" onClick={() => moveBlock(index, 1)} className="rounded-lg border border-white/10 px-2 py-1 text-xs text-slate-200">↓</button>
                <button type="button" onClick={() => addBlock(block.type, index)} className="rounded-lg border border-cyan-400/30 px-2 py-1 text-xs text-cyan-200">+</button>
                <button type="button" onClick={() => removeBlock(index)} className="rounded-lg border border-rose-400/30 px-2 py-1 text-xs text-rose-200">×</button>
              </div>
            </div>

            {block.type === "heading" || block.type === "paragraph" ? (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.25em] text-slate-400">Teks</label>
                  <textarea
                    value={block.props?.text || ""}
                    onChange={(event) => updateProps(index, { text: event.target.value })}
                    rows={3}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100"
                  />
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs uppercase tracking-[0.25em] text-slate-400">Warna</label>
                    <input
                      type="color"
                      value={block.props?.color || "#f8fafc"}
                      onChange={(event) => updateProps(index, { color: event.target.value })}
                      className="h-10 w-full rounded-lg border border-white/10 bg-transparent"
                    />
                  </div>
                  {block.type === "paragraph" ? (
                    <>
                      <div>
                        <label className="mb-1 block text-xs uppercase tracking-[0.25em] text-slate-400">Bold</label>
                        <input
                          type="checkbox"
                          checked={Boolean(block.props?.bold)}
                          onChange={(event) => updateProps(index, { bold: event.target.checked })}
                          className="mt-2 h-4 w-4"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs uppercase tracking-[0.25em] text-slate-400">Align</label>
                        <select
                          value={block.props?.align || "left"}
                          onChange={(event) => updateProps(index, { align: event.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100"
                        >
                          <option value="left">Kiri</option>
                          <option value="center">Tengah</option>
                          <option value="right">Kanan</option>
                        </select>
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
            ) : null}

            {block.type === "image" ? (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.25em] text-slate-400">URL Gambar</label>
                  <input
                    value={block.props?.src || ""}
                    onChange={(event) => updateProps(index, { src: event.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.25em] text-slate-400">Alt Text</label>
                  <input
                    value={block.props?.alt || ""}
                    onChange={(event) => updateProps(index, { alt: event.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100"
                  />
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
        <p className="text-sm font-medium text-cyan-200">Pratinjau blok</p>
        <div className="mt-3 rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-slate-100">
          {blocks.length === 0 ? <p className="text-sm text-slate-400">Belum ada blok.</p> : blocks.map((block, index) => <div key={`${block.type}-preview-${index}`} className="mb-3">{renderPreview(block)}</div>)}
        </div>
      </div>

      <textarea name="content" value={jsonValue} readOnly className="hidden" />
    </div>
  );
}

function renderPreview(block: ContentBlock) {
  switch (block.type) {
    case "heading":
      return (
        <h3
          className="text-2xl font-semibold whitespace-pre-wrap break-words"
          style={{
            color: block.props?.color || "#f8fafc",
          }}
        >
          {block.props?.text || "Judul"}
        </h3>
      ); case "paragraph":
      return (
        <p
          className={`text-base leading-7 whitespace-pre-wrap break-words ${block.props?.bold ? "font-semibold" : "font-normal"
            }`}
          style={{
            color: block.props?.color || "#f8fafc",
            textAlign: (block.props?.align as React.CSSProperties["textAlign"]) || "left",
          }}
        >
          {block.props?.text || "Paragraf"}
        </p>
      );
    case "image":
      return <img src={block.props?.src || "https://placehold.co/1200x700?text=Image"} alt={block.props?.alt || "Gambar"} className="h-auto w-full rounded-xl" />;
    case "divider":
      return <div className="my-3 h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />;
    default:
      return null;
  }
}
