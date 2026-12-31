import { formatBytes } from "../lib/utils";
import type { CompressedImage } from "../types/image-compressor";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { useEffect } from "react";

interface ImageLightboxProps {
  images: CompressedImage[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onDownload: (content: string, fileName: string) => void;
}

export default function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
  onDownload,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && images.length > 1 && activeIndex !== null) {
        onNavigate((activeIndex + 1) % images.length);
      } else if (e.key === "ArrowLeft" && images.length > 1 && activeIndex !== null) {
        onNavigate((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const active = images[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview of ${active.fileName}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 text-neutral-100 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-neutral-800 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{active.fileName}</p>
            <p className="font-mono text-xs tabular-nums text-neutral-400">
              {formatBytes(active.originalImageSize)} →{" "}
              {formatBytes(active.compressedImageSize)} (
              {active.usedOriginal ? "kept original" : `${active.compressionPercentage}%`})
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onDownload(active.content, active.fileName)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-200"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Download
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-neutral-900 p-4">
          {images.length > 1 && (
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
              aria-label="Previous image"
              className="absolute left-3 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-neutral-950/75 text-white transition-colors hover:bg-neutral-950"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
          )}

          <img
            src={active.content}
            alt={active.fileName}
            className="max-h-[70vh] max-w-full rounded-md object-contain"
          />

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % images.length)}
              aria-label="Next image"
              className="absolute right-3 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-neutral-950/75 text-white transition-colors hover:bg-neutral-950"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
