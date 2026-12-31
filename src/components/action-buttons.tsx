import { downloadZip } from "../lib/download";
import { calculateCompressionStats, formatBytes } from "../lib/utils";
import type { CompressedImage } from "../types/image-compressor";
import { Download, RotateCcw } from "lucide-react";

interface ActionButtonsProps {
  compressedImages: CompressedImage[];
  zipFile: Blob | null;
  onReset: () => void;
}

export default function ActionButtons({
  compressedImages,
  zipFile,
  onReset,
}: ActionButtonsProps) {
  if (compressedImages.length === 0) {
    return null;
  }

  const totalOriginal = compressedImages.reduce(
    (sum, item) => sum + item.originalImageSize,
    0
  );
  const totalCompressed = compressedImages.reduce(
    (sum, item) => sum + item.compressedImageSize,
    0
  );
  const { savedBytes, savedPercentage } = calculateCompressionStats(
    totalOriginal,
    totalCompressed
  );

  return (
    <div className="animate-fade-slide-in mt-6 flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800 dark:bg-neutral-900">
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        <span className="font-semibold text-neutral-900 dark:text-neutral-100">
          {compressedImages.length}{" "}
          {compressedImages.length === 1 ? "image" : "images"}
        </span>
        <span className="mx-2" aria-hidden="true">
          ·
        </span>
        <span className="font-mono text-xs tabular-nums">
          {formatBytes(totalOriginal)} → {formatBytes(totalCompressed)}
        </span>
        {savedBytes > 0 && (
          <>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
              Saved {formatBytes(savedBytes)} ({savedPercentage}%)
            </span>
          </>
        )}
      </p>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => downloadZip(zipFile)}
          disabled={!zipFile}
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:pointer-events-none disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          <Download className="size-4" aria-hidden="true" />
          Download All (ZIP)
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  );
}
