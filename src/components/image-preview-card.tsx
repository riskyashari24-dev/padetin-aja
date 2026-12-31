import { formatBytes } from "../lib/utils";
import type { CompressedImage } from "../types/image-compressor";
import { Download, Eye } from "lucide-react";
import { memo } from "react";

interface ImagePreviewCardProps {
  image: CompressedImage;
  onDownload: (content: string, fileName: string) => void;
  onPreview: (image: CompressedImage) => void;
}

const ImagePreviewCard = memo(function ImagePreviewCard({
  image,
  onDownload,
  onPreview,
}: ImagePreviewCardProps) {
  const isUnchanged = image.usedOriginal || image.compressedImageSize >= image.originalImageSize;

  return (
    <article
      data-testid="image-card"
      className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-3 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
    >
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={() => onPreview(image)}
          aria-label={`Preview ${image.fileName}`}
          className="group relative size-12 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800"
        >
          <img
            src={image.content}
            alt={image.fileName}
            className="size-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-neutral-950/35 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Eye className="size-4" aria-hidden="true" />
          </span>
        </button>

        <div className="min-w-0">
          <p
            title={image.fileName}
            className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100"
          >
            {image.fileName}
          </p>
          <p className="mt-1 flex items-center gap-x-1.5 whitespace-nowrap font-mono text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400">
            <span>{formatBytes(image.originalImageSize)}</span>
            <span aria-hidden="true">→</span>
            <span
              className={
                isUnchanged
                  ? "text-neutral-600 dark:text-neutral-300"
                  : "font-medium text-emerald-700 dark:text-emerald-400"
              }
            >
              {formatBytes(image.compressedImageSize)}
            </span>
            <span className={isUnchanged ? "text-neutral-500 dark:text-neutral-400" : "text-emerald-700 dark:text-emerald-400"}>
              ({isUnchanged ? "original" : `${image.compressionPercentage}%`})
            </span>
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDownload(image.content, image.fileName)}
        aria-label={`Download ${image.fileName}`}
        title={`Download ${image.fileName}`}
        className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
      >
        <Download className="size-4" aria-hidden="true" />
      </button>
    </article>
  );
});

export default ImagePreviewCard;
