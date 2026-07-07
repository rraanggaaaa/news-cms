export type ContentBlock = {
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

export function renderBlock(block: ContentBlock) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          className="text-3xl font-semibold leading-tight"
          style={{ color: block.props?.color || "#f8fafc" }}
        >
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
          <img
            src={block.props?.src || "https://placehold.co/1200x700?text=Image"}
            alt={block.props?.alt || "Gambar"}
            className="h-auto w-full object-cover"
          />
        </div>
      );
    case "divider":
      return <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />;
    default:
      return null;
  }
}
