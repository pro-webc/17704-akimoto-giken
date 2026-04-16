import { ImageIcon } from "lucide-react";

export default function ImagePlaceholder({
  alt,
  aspectRatio = "16/9",
  className = "",
}: {
  alt: string;
  aspectRatio?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative bg-gradient-to-br from-zinc-200 to-zinc-300 flex items-center justify-center overflow-hidden ${className}`}
      style={aspectRatio !== "auto" ? { aspectRatio } : undefined}
      role="img"
      aria-label={alt}
      data-placeholder="true"
      data-alt={alt}
    >
      <ImageIcon className="w-8 h-8 text-zinc-400" strokeWidth={1.5} />
    </div>
  );
}
