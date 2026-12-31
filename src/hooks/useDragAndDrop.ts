import { extractDroppedFiles, isFileDrag } from "../lib/file-validation";
import { useEffect, useRef, useState } from "react";

interface UseDragAndDropOptions {
  onFilesDropped: (files: File[]) => void;
}

/**
 * Windows 11-safe drag-and-drop hook for pure web apps.
 *
 * Key fixes over the original Tauri desktop implementation:
 * 1. Uses a depth counter instead of fragile `e.relatedTarget` checks that flicker on Windows 11 Chromium/Edge.
 * 2. Explicitly sets `dataTransfer.dropEffect = "copy"` on every `dragover` event.
 * 3. Registers window-level listeners so dropping slightly outside the drop zone still works
 *    and never causes the browser to navigate away to open the image file.
 * 4. Extracts files via `dataTransfer.files` with a fallback to `dataTransfer.items`.
 */
export function useDragAndDrop({ onFilesDropped }: UseDragAndDropOptions) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [isWindowDragging, setIsWindowDragging] = useState(false);

  const dropCounterRef = useRef(0);
  const windowCounterRef = useRef(0);
  const onFilesDroppedRef = useRef(onFilesDropped);

  useEffect(() => {
    onFilesDroppedRef.current = onFilesDropped;
  }, [onFilesDropped]);

  useEffect(() => {
    const resetAllDragState = () => {
      dropCounterRef.current = 0;
      windowCounterRef.current = 0;
      setIsDragActive(false);
      setIsWindowDragging(false);
    };

    const handleWindowDragEnter = (e: DragEvent) => {
      if (!isFileDrag(e.dataTransfer)) return;
      e.preventDefault();
      windowCounterRef.current += 1;
      setIsWindowDragging(true);
    };

    const handleWindowDragOver = (e: DragEvent) => {
      if (!isFileDrag(e.dataTransfer)) return;
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = "copy";
      }
      setIsWindowDragging(true);
    };

    const handleWindowDragLeave = (e: DragEvent) => {
      if (!isFileDrag(e.dataTransfer)) return;
      e.preventDefault();
      windowCounterRef.current = Math.max(0, windowCounterRef.current - 1);
      if (windowCounterRef.current === 0) {
        setIsWindowDragging(false);
        dropCounterRef.current = 0;
        setIsDragActive(false);
      }
    };

    const handleWindowDrop = (e: DragEvent) => {
      if (!isFileDrag(e.dataTransfer)) return;
      e.preventDefault();
      const droppedFiles = extractDroppedFiles(e.dataTransfer);
      resetAllDragState();
      if (droppedFiles.length > 0) {
        onFilesDroppedRef.current(droppedFiles);
      }
    };

    window.addEventListener("dragenter", handleWindowDragEnter);
    window.addEventListener("dragover", handleWindowDragOver);
    window.addEventListener("dragleave", handleWindowDragLeave);
    window.addEventListener("drop", handleWindowDrop);
    window.addEventListener("dragend", resetAllDragState);
    window.addEventListener("blur", resetAllDragState);

    return () => {
      window.removeEventListener("dragenter", handleWindowDragEnter);
      window.removeEventListener("dragover", handleWindowDragOver);
      window.removeEventListener("dragleave", handleWindowDragLeave);
      window.removeEventListener("drop", handleWindowDrop);
      window.removeEventListener("dragend", resetAllDragState);
      window.removeEventListener("blur", resetAllDragState);
    };
  }, []);

  const handleDragEnter = (e: React.DragEvent<HTMLElement>) => {
    if (!isFileDrag(e.dataTransfer)) return;
    e.preventDefault();
    e.stopPropagation();
    dropCounterRef.current += 1;
    setIsDragActive(true);
  };

  const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
    if (!isFileDrag(e.dataTransfer)) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = "copy";
    }
    if (!isDragActive) {
      setIsDragActive(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLElement>) => {
    if (!isFileDrag(e.dataTransfer)) return;
    e.preventDefault();
    e.stopPropagation();
    dropCounterRef.current = Math.max(0, dropCounterRef.current - 1);
    if (dropCounterRef.current === 0) {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const droppedFiles = extractDroppedFiles(e.dataTransfer);
    dropCounterRef.current = 0;
    windowCounterRef.current = 0;
    setIsDragActive(false);
    setIsWindowDragging(false);

    if (droppedFiles.length > 0) {
      onFilesDroppedRef.current(droppedFiles);
    }
  };

  return {
    isDragActive,
    isWindowDragging,
    handleDragEnter,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
}
