export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-4 text-center text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
      <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span>
          Fork of{" "}
          <a
            href="https://github.com/abue-ammar/image-compressor"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-700 underline underline-offset-2 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
          >
            abue-ammar/image-compressor
          </a>
        </span>
        <span aria-hidden="true">·</span>
        <a
          href="https://opensource.org/licenses/MIT"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
        >
          MIT License
        </a>
        <span aria-hidden="true">·</span>
        <span>Processed locally in your browser</span>
      </p>
    </footer>
  );
}
