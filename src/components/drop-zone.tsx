import { useDragAndDrop } from "../hooks/useDragAndDrop";
import { ImagePlus, Upload } from "lucide-react";
import { useRef } from "react";

interface DropZoneProps {
  onFilesSelected: (files: FileList | File[]) => void;
  disabled?: boolean;
}

export default function DropZone({
  onFilesSelected,
  disabled = false,
}: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    isDragActive,
    isWindowDragging,
    handleDragEnter,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = useDragAndDrop({
    onFilesDropped: onFilesSelected,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (selected && selected.length > 0) {
      onFilesSelected(Array.from(selected));
    }
    // Reset input value so re-selecting the exact same file triggers onChange again.
    e.target.value = "";
  };

  const openFilePicker = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const active = isDragActive || isWindowDragging;

  return (
    <>
      {isWindowDragging && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/25 backdrop-blur-[2px]"
        >
          <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-neutral-900 bg-white px-8 py-6 text-center shadow-lg dark:border-neutral-100 dark:bg-neutral-900">
            <Upload className="size-7 text-neutral-900 dark:text-neutral-100" />
            <p className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              Drop images anywhere to compress
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Original filenames will be preserved
            </p>
          </div>
        </div>
      )}

      <div
        role="region"
        aria-label="Image upload drop zone"
        data-testid="drop-zone"
        data-drag-active={active ? "true" : "false"}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors duration-150 ${
          active
            ? "border-neutral-900 bg-neutral-100 dark:border-neutral-100 dark:bg-neutral-800/80"
            : "border-neutral-300 bg-white hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-neutral-600"
        }`}
      >
        <input
          ref={inputRef}
          id="file-input"
          data-testid="file-input"
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload image files"
        />

        <div className="pointer-events-none mb-3 flex size-12 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
          {active ? (
            <Upload className="size-5" aria-hidden="true" />
          ) : (
            <ImagePlus className="size-5" aria-hidden="true" />
          )}
        </div>

        <p className="pointer-events-none text-base font-semibold text-neutral-900 dark:text-neutral-100">
          {active ? "Release to compress images" : "Drag & drop images here"}
        </p>

        <p className="pointer-events-none mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Supports JPG, JPEG, PNG, and WEBP
        </p>

        <button
          type="button"
          onClick={openFilePicker}
          disabled={disabled}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:pointer-events-none disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          Select Images
        </button>
      </div>
    </>
  );
}
