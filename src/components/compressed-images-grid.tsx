import { downloadSingleImage } from "../lib/download";
import type { CompressedImage } from "../types/image-compressor";
import { Inbox } from "lucide-react";
import { useState } from "react";
import ImageLightbox from "./image-lightbox";
import ImagePreviewCard from "./image-preview-card";

interface CompressedImagesGridProps {
  compressedImages: CompressedImage[];
}

export default function CompressedImagesGrid({
  compressedImages,
}: CompressedImagesGridProps) {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  if (compressedImages.length === 0) {
    return (
      <section
        aria-label="Compressed images"
        className="flex flex-col items-center justify-center py-8 text-center text-neutral-500 dark:text-neutral-400"
      >
        <Inbox className="mb-3 size-10 text-neutral-400 dark:text-neutral-500" strokeWidth={1.5} aria-hidden="true" />
        <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
          No Compressed Images
        </h2>
        <p className="mt-1 max-w-md text-balance text-sm">
          Drop or select images above to compress them locally. Results appear here
          with their exact original filenames.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Compressed images" className="pt-4 pb-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {compressedImages.map((image, index) => (
          <ImagePreviewCard
            key={`${image.fileName}-${image.originalImageSize}-${index}`}
            image={image}
            onDownload={downloadSingleImage}
            onPreview={() => setPreviewIndex(index)}
          />
        ))}
      </div>

      <ImageLightbox
        images={compressedImages}
        activeIndex={previewIndex}
        onClose={() => setPreviewIndex(null)}
        onNavigate={setPreviewIndex}
        onDownload={downloadSingleImage}
      />
    </section>
  );
}
