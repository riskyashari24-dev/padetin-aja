import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type Theme } from "./theme-provider";

const NEXT_THEME: Record<Theme, Theme> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const THEME_LABEL: Record<Theme, string> = {
  system: "System theme (switch to light)",
  light: "Light theme (switch to dark)",
  dark: "Dark theme (switch to system)",
};

export default function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-neutral-50/90 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-6 text-neutral-900 dark:text-neutral-100"
            viewBox="0 0 24 24"
            strokeWidth={1.9}
            stroke="currentColor"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M15 8h.01" />
            <path d="M11 21h-5a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v5.5" />
            <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l2 2" />
            <path d="M17.8 20.817l-2.172 1.138a.392 .392 0 0 1 -.568 -.41l.415 -2.411l-1.757 -1.707a.389 .389 0 0 1 .217 -.665l2.428 -.352l1.086 -2.193a.392 .392 0 0 1 .702 0l1.086 2.193l2.428 .352a.39 .39 0 0 1 .217 .665l-1.757 1.707l.414 2.41a.39 .39 0 0 1 -.567 .411l-2.172 -1.138z" />
          </svg>
          <span>Image Compressor</span>
        </a>

        <button
          type="button"
          onClick={() => setTheme(NEXT_THEME[theme])}
          aria-label={THEME_LABEL[theme]}
          title={THEME_LABEL[theme]}
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
        >
          {theme === "light" && <Sun className="size-4" aria-hidden="true" />}
          {theme === "dark" && <Moon className="size-4" aria-hidden="true" />}
          {theme === "system" && <Monitor className="size-4" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
