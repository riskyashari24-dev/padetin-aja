/**
 * Split a filename into its base name and extension (including leading dot).
 */
export function splitFileName(fileName: string): { base: string; ext: string } {
  const dotIndex = fileName.lastIndexOf(".");
  if (dotIndex <= 0) {
    return { base: fileName, ext: "" };
  }
  return {
    base: fileName.slice(0, dotIndex),
    ext: fileName.slice(dotIndex),
  };
}

/**
 * Return the exact original filename for export without adding suffixes or changing extension.
 * Falls back to a safe default only if the input name is blank.
 */
export function getPreservedFileName(originalName: string): string {
  const trimmed = originalName.trim();
  if (!trimmed) {
    return "image";
  }
  // Strip any accidental directory path prefix reported by certain Windows drag sources.
  const slashIndex = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
  const baseFileName = slashIndex >= 0 ? trimmed.slice(slashIndex + 1) : trimmed;
  return baseFileName || "image";
}

/**
 * Build ZIP entry names that preserve exact original filenames when unique.
 * Only appends a numeric counter if two different files in the same batch share an identical name,
 * preventing JSZip from silently overwriting one of them.
 */
export function buildUniqueZipNames(fileNames: string[]): string[] {
  const counts = new Map<string, number>();

  return fileNames.map((rawName) => {
    const preserved = getPreservedFileName(rawName);
    const key = preserved.toLowerCase();
    const seen = counts.get(key) ?? 0;

    if (seen === 0) {
      counts.set(key, 1);
      return preserved;
    }

    const { base, ext } = splitFileName(preserved);
    let suffix = seen;
    let candidate = `${base} (${suffix})${ext}`;
    while (counts.has(candidate.toLowerCase())) {
      suffix += 1;
      candidate = `${base} (${suffix})${ext}`;
    }

    counts.set(key, suffix + 1);
    counts.set(candidate.toLowerCase(), 1);
    return candidate;
  });
}
