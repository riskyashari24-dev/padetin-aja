export const ALLOWED_FORMATS = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const;

export const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"] as const;

export interface FileLike {
  name: string;
  type: string;
}

export interface DataTransferLike {
  files?: ArrayLike<File>;
  items?: ArrayLike<{
    kind: string;
    getAsFile?: () => File | null;
  }>;
  types?: ArrayLike<string>;
}

/**
 * Validate whether a file is a supported image format.
 * Checks MIME type first, then falls back to filename extension because
 * Windows 11 Explorer / OneDrive / desktop drag sources can occasionally
 * deliver an empty `file.type` for valid image files.
 */
export function validateFileType(file: FileLike): boolean {
  const normalizedType = (file.type || "").toLowerCase().trim();
  if (
    normalizedType &&
    (ALLOWED_FORMATS as readonly string[]).includes(normalizedType)
  ) {
    return true;
  }

  const normalizedName = (file.name || "").toLowerCase().trim();
  return ALLOWED_EXTENSIONS.some((ext) => normalizedName.endsWith(ext));
}

/**
 * Split incoming files into valid supported images and rejected files.
 */
export function partitionFiles<T extends FileLike>(
  files: ArrayLike<T> | T[]
): { validFiles: T[]; invalidFiles: T[] } {
  const validFiles: T[] = [];
  const invalidFiles: T[] = [];

  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    if (!file) continue;
    if (validateFileType(file)) {
      validFiles.push(file);
    } else {
      invalidFiles.push(file);
    }
  }

  return { validFiles, invalidFiles };
}

/**
 * Detect whether a drag event carries files (compatible with Windows 11 Chrome/Edge/Firefox).
 */
export function isFileDrag(dataTransfer: DataTransferLike | null | undefined): boolean {
  if (!dataTransfer) return false;

  if (dataTransfer.types) {
    for (let i = 0; i < dataTransfer.types.length; i += 1) {
      const type = String(dataTransfer.types[i]).toLowerCase();
      if (type === "files" || type === "application/x-moz-file") {
        return true;
      }
    }
  }

  if (dataTransfer.items) {
    for (let i = 0; i < dataTransfer.items.length; i += 1) {
      if (dataTransfer.items[i]?.kind === "file") {
        return true;
      }
    }
  }

  return Boolean(dataTransfer.files && dataTransfer.files.length > 0);
}

/**
 * Extract dropped files robustly from `dataTransfer.files` with a fallback to
 * `dataTransfer.items` for Windows 11 drag sources where `.files` may be empty.
 */
export function extractDroppedFiles(
  dataTransfer: DataTransferLike | null | undefined
): File[] {
  if (!dataTransfer) return [];

  if (dataTransfer.files && dataTransfer.files.length > 0) {
    return Array.from(dataTransfer.files).filter(Boolean);
  }

  const collected: File[] = [];
  if (dataTransfer.items && dataTransfer.items.length > 0) {
    for (let i = 0; i < dataTransfer.items.length; i += 1) {
      const item = dataTransfer.items[i];
      if (item && item.kind === "file" && typeof item.getAsFile === "function") {
        const file = item.getAsFile();
        if (file) {
          collected.push(file);
        }
      }
    }
  }

  return collected;
}

/**
 * Infer a MIME type when a Windows 11 drag source provides an empty `file.type`.
 */
export function inferMimeType(file: FileLike): string {
  const normalizedType = (file.type || "").toLowerCase().trim();
  if (normalizedType) {
    return normalizedType === "image/jpg" ? "image/jpeg" : normalizedType;
  }

  const normalizedName = (file.name || "").toLowerCase().trim();
  if (normalizedName.endsWith(".png")) return "image/png";
  if (normalizedName.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
}
