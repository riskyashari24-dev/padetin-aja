export default function Intro() {
  return (
    <section className="animate-fade-slide-in pt-8 pb-6 text-center sm:pt-10">
      <h1 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100">
        Free &amp; Open Source Image Compressor
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
        Compress images instantly and securely right in your browser. Zero uploads,
        full privacy, and exported files keep their exact original names.
      </p>
      <p className="mt-4 flex flex-col items-center justify-center gap-x-2 gap-y-1 text-xs text-neutral-500 sm:flex-row dark:text-neutral-400">
        <span className="flex items-center gap-x-2">
          <span>JPG, JPEG, PNG, WEBP</span>
          <span aria-hidden="true">·</span>
          <span>Local browser processing</span>
        </span>
        <span className="hidden sm:inline" aria-hidden="true">
          ·
        </span>
        <span>Original filenames preserved</span>
      </p>
    </section>
  );
}
