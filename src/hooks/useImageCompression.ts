import { partitionFiles } from "../lib/file-validation";
import { processImages } from "../lib/image-compression";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { CompressedImage } from "../types/image-compressor";

export function useImageCompression() {
  const [compressedImages, setCompressedImages] = useState<CompressedImage[]>([]);
  const [zipFile, setZipFile] = useState<Blob | null>(null);
  const [loading, setLoading] = useState(false);
  const [quality, setQuality] = useState(60);
  const [files, setFiles] = useState<File[]>([]);
  const [compressProgress, setCompressProgress] = useState(0);

  const runIdRef = useRef(0);

  const handleImages = useCallback(async (targetFiles: File[], targetQuality: number) => {
    const currentRunId = ++runIdRef.current;
    setLoading(true);
    setCompressProgress(0);

    try {
      const { compressedImages: results, zipFile: nextZip } = await processImages(
        targetFiles,
        targetQuality,
        (progress) => {
          if (currentRunId === runIdRef.current) {
            setCompressProgress(progress);
          }
        },
        () => currentRunId !== runIdRef.current
      );

      if (currentRunId === runIdRef.current) {
        setCompressedImages(results);
        setZipFile(nextZip);
      }
    } catch (error) {
      if (currentRunId === runIdRef.current) {
        console.error("Error processing images:", error);
        toast.error("Failed to compress one or more images.");
      }
    } finally {
      if (currentRunId === runIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  const handleFilesSelected = useCallback((incoming: FileList | File[]) => {
    const { validFiles, invalidFiles } = partitionFiles(incoming);

    if (invalidFiles.length > 0) {
      const names = invalidFiles.map((file) => file.name).join(", ");
      toast.error("Unsupported file format. Please upload JPG, JPEG, PNG, or WEBP.", {
        description: names,
        duration: 5000,
      });
    }

    if (validFiles.length === 0) {
      return;
    }

    setCompressedImages([]);
    setZipFile(null);
    setCompressProgress(0);
    setFiles(validFiles);
  }, []);

  const handleQualityChange = useCallback((nextQuality: number) => {
    setQuality(nextQuality);
  }, []);

  const resetCompression = useCallback(() => {
    runIdRef.current += 1;
    setQuality(60);
    setCompressProgress(0);
    setCompressedImages([]);
    setZipFile(null);
    setFiles([]);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (files.length > 0) {
      void handleImages(files, quality);
    }
  }, [files, quality, handleImages]);

  return {
    compressedImages,
    zipFile,
    loading,
    quality,
    files,
    compressProgress,
    handleFilesSelected,
    handleQualityChange,
    resetCompression,
  };
}
