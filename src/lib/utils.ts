import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 B";
  }

  const units = ["B", "KB", "MB", "GB", "TB"];
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  const value = bytes / 1024 ** exponent;
  return `${exponent === 0 ? value : value.toFixed(2)} ${units[exponent]}`;
}

export type QualityLevel = "recommended" | "moderate" | "not-recommended";

export interface QualityInfo {
  label: string;
  level: QualityLevel;
}

export function getQualityInfo(value: number): QualityInfo {
  if (value === 60 || value === 80) {
    return { label: "Recommended", level: "recommended" };
  }
  if (value === 20 || value === 40) {
    return { label: "Moderate", level: "moderate" };
  }
  return { label: "Not Recommended", level: "not-recommended" };
}

export function calculateCompressionStats(
  originalBytes: number,
  compressedBytes: number
): { savedBytes: number; deltaPercentage: string; savedPercentage: string } {
  if (originalBytes <= 0) {
    return { savedBytes: 0, deltaPercentage: "0.00", savedPercentage: "0.00" };
  }

  const savedBytes = Math.max(0, originalBytes - compressedBytes);
  const delta = ((compressedBytes - originalBytes) / originalBytes) * 100;
  const saved = (savedBytes / originalBytes) * 100;

  return {
    savedBytes,
    deltaPercentage: delta.toFixed(2),
    savedPercentage: saved.toFixed(2),
  };
}
