import { toast } from "sonner";
import { getPreservedFileName } from "./filename";

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64Data] = dataUrl.split(",");
  const mimeMatch = /^data:([^;]+)/.exec(header || "");
  const mimeType = mimeMatch?.[1] || "application/octet-stream";
  const binaryString = atob(base64Data || "");
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i += 1) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

function triggerBrowserDownload(blob: Blob, downloadFileName: string) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = downloadFileName;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

export function downloadZip(zipFile: Blob | null) {
  if (!zipFile) {
    toast.error("No ZIP file available yet.");
    return;
  }

  try {
    triggerBrowserDownload(zipFile, "images.zip");
    toast.success("ZIP downloaded.");
  } catch (err) {
    console.error("Failed to download ZIP:", err);
    toast.error("Failed to download ZIP.");
  }
}

export function downloadSingleImage(dataUrl: string, fileName: string) {
  try {
    const preservedName = getPreservedFileName(fileName);
    const blob = dataUrlToBlob(dataUrl);
    triggerBrowserDownload(blob, preservedName);
    toast.success(`Downloaded ${preservedName}`);
  } catch (err) {
    console.error("Failed to download image:", err);
    toast.error("Failed to download image.");
  }
}
