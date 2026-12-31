import { Toaster } from "sonner";
import ActionButtons from "./components/action-buttons";
import CompressedImagesGrid from "./components/compressed-images-grid";
import DropZone from "./components/drop-zone";
import Footer from "./components/footer";
import Header from "./components/header";
import ImageQualitySlider from "./components/image-quality-slider";
import Intro from "./components/intro";
import LoadingSpinner from "./components/loading-spinner";
import { ThemeProvider, useTheme } from "./components/theme-provider";
import { useImageCompression } from "./hooks/useImageCompression";

function CompressorApp() {
  const { resolvedTheme } = useTheme();
  const {
    compressedImages,
    zipFile,
    loading,
    quality,
    compressProgress,
    handleFilesSelected,
    handleQualityChange,
    resetCompression,
  } = useImageCompression();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-4 sm:px-6">
        <Intro />
        <ImageQualitySlider value={quality} onChange={handleQualityChange} />
        <DropZone onFilesSelected={handleFilesSelected} disabled={loading} />
        <ActionButtons
          compressedImages={compressedImages}
          zipFile={zipFile}
          onReset={resetCompression}
        />

        {loading ? (
          <LoadingSpinner compressProgress={compressProgress} />
        ) : (
          <CompressedImagesGrid compressedImages={compressedImages} />
        )}
      </main>

      <Footer />
      <Toaster theme={resolvedTheme} position="top-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="image-compressor-theme">
      <CompressorApp />
    </ThemeProvider>
  );
}
