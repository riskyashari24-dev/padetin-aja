import Compressor from "compressorjs";
import JSZip from "jszip";
import type { CompressedImage } from "../types/image-compressor";
import { inferMimeType } from "./file-validation";
import { buildUniqueZipNames, getPreservedFileName } from "./filename";
import { calculateCompressionStats } from "./utils";

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read file"));
    reader.readAsDataURL(blob);
  });
}

function normalizeFileWithMime(file: File): File {
  if (file.type) return file;
  const inferred = inferMimeType(file);
  return new File([file], file.name, {
    type: inferred,
    lastModified: file.lastModified,
  });
}

export function compressImageBlob(file: File, quality: number): Promise<Blob> {
  const normalized = normalizeFileWithMime(file);
  const isPng = normalized.type === "image/png";

  return new Promise((resolve, reject) => {
    new Compressor(normalized, {
      quality: quality / 100,
      mimeType: isPng ? "image/webp" : "auto",
      convertSize: Infinity,
      convertTypes: [],
      success(result: Blob) {
        resolve(result);
      },
      error(err: Error) {
        reject(err);
      },
    });
  });
}

export async function processImages(
  files: File[],
  quality: number,
  onProgress: (progress: number) => void,
  isCancelled?: () => boolean
): Promise<{ compressedImages: CompressedImage[]; zipFile: Blob | null }> {
  const compressedImages: CompressedImage[] = [];
  const zip = new JSZip();
  const folder = zip.folder("compressed_images");

  const preservedNames = files.map((file) => getPreservedFileName(file.name));
  const zipEntryNames = buildUniqueZipNames(preservedNames);

  for (let i = 0; i < files.length; i += 1) {
    if (isCancelled?.()) {
      return { compressedImages: [], zipFile: null };
    }

    const file = files[i];
    const preservedFileName = preservedNames[i];
    const zipEntryName = zipEntryNames[i];

    let compressedBlob: Blob;
    try {
      compressedBlob = await compressImageBlob(file, quality);
    } catch {
      // If compression fails on an edge-case image, keep the original file intact.
      compressedBlob = file;
    }

    // Never deliver a file larger than the original input.
    const useOriginal = compressedBlob.size >= file.size;
    const finalBlob = useOriginal ? file : compressedBlob;
    const finalSize = finalBlob.size;
    const finalContent = await readBlobAsDataUrl(finalBlob);
    const { deltaPercentage } = calculateCompressionStats(file.size, finalSize);

    compressedImages.push({
      fileName: preservedFileName,
      originalImageSize: file.size,
      compressedImageSize: finalSize,
      fileType: inferMimeType(file),
      content: finalContent,
      compressionPercentage: deltaPercentage,
      usedOriginal: useOriginal,
    });

    folder?.file(zipEntryName, finalBlob);

    const progress = Math.floor(((i + 1) / files.length) * 100);
    onProgress(progress);
  }

  if (isCancelled?.()) {
    return { compressedImages: [], zipFile: null };
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });
  return {
    compressedImages,
    zipFile: zipBlob,
  };
}
