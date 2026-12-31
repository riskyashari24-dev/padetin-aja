interface LoadingSpinnerProps {
  compressProgress: number;
}

export default function LoadingSpinner({
  compressProgress,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 py-12"
    >
      <div className="flex items-center gap-2.5">
        <div className="relative size-5 shrink-0">
          <div className="size-5 rounded-full border-2 border-neutral-200 dark:border-neutral-700" />
          <div className="absolute inset-0 size-5 animate-spin rounded-full border-2 border-transparent border-t-neutral-900 dark:border-t-neutral-100" />
        </div>
        <span className="text-sm font-medium text-neutral-700 tabular-nums dark:text-neutral-300">
          {compressProgress >= 100
            ? "Finalizing..."
            : `Compressing... ${compressProgress}%`}
        </span>
      </div>
      <div className="h-1.5 w-48 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
        <div
          className="h-full bg-neutral-900 transition-[width] duration-150 dark:bg-neutral-100"
          style={{ width: `${Math.min(100, Math.max(0, compressProgress))}%` }}
        />
      </div>
    </div>
  );
}
