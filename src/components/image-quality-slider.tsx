import { getQualityInfo, type QualityLevel } from "../lib/utils";

interface ImageQualitySliderProps {
  value: number;
  onChange: (value: number) => void;
}

const LEVEL_COLOR: Record<QualityLevel, string> = {
  recommended: "text-emerald-700 dark:text-emerald-400",
  moderate: "text-amber-700 dark:text-amber-400",
  "not-recommended": "text-red-700 dark:text-red-400",
};

const STOPS = ["Low", "Fair", "Okay", "Good", "High", "Max"];

export default function ImageQualitySlider({
  value,
  onChange,
}: ImageQualitySliderProps) {
  const { label, level } = getQualityInfo(value);

  return (
    <section
      aria-label="Compression quality"
      className="mb-6 rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label
          htmlFor="quality-slider"
          className="text-sm font-semibold text-neutral-900 dark:text-neutral-100"
        >
          Image Quality:{" "}
          <span className="font-mono tabular-nums">{value}%</span>
          <span className={`ml-2 text-xs font-medium ${LEVEL_COLOR[level]}`}>
            ({label})
          </span>
        </label>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Higher quality means a larger file size
        </p>
      </div>

      <div className="mt-4">
        <input
          id="quality-slider"
          type="range"
          min={0}
          max={100}
          step={20}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            background: `linear-gradient(to right, currentColor ${value}%, transparent ${value}%)`,
          }}
          className="quality-slider h-1.5 w-full cursor-pointer rounded-full bg-neutral-200 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100"
        />
        <div className="mt-2 flex justify-between text-xs text-neutral-500 dark:text-neutral-400">
          {STOPS.map((stop, index) => {
            const stopValue = index * 20;
            const active = value === stopValue;
            return (
              <span
                key={stop}
                className={
                  active
                    ? "font-semibold text-neutral-900 dark:text-neutral-100"
                    : ""
                }
              >
                {stop}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
