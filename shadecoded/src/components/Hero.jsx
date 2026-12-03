import { useEffect, useMemo, useRef, useState } from "react";
import { BRANDS, MATRIX, swatchColor } from "../data/shadecodedData";

const DIAL_PICKS = [
  { row: MATRIX[0], brand: BRANDS[4] },
  { row: MATRIX[2], brand: BRANDS[1] },
  { row: MATRIX[5], brand: BRANDS[2] },
  { row: MATRIX[7], brand: BRANDS[0] },
  { row: MATRIX[10], brand: BRANDS[3] },
  { row: MATRIX[11], brand: BRANDS[4] },
  { row: MATRIX[12], brand: BRANDS[1] },
  { row: MATRIX[14], brand: BRANDS[3] },
];

export default function Hero({ onStartMatching, onBrowseMatrix }) {
  const dialRef = useRef(null);
  const [dialRadius, setDialRadius] = useState(145);
  const [activeIndex, setActiveIndex] = useState(4);
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    const updateRadius = () => {
      if (!dialRef.current) return;
      const width = dialRef.current.getBoundingClientRect().width;
      setDialRadius(Math.max(54, width * 0.36));
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DIAL_PICKS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentPick = useMemo(() => DIAL_PICKS[activeIndex], [activeIndex]);

  return (
    <section id="home" className="dotfield relative overflow-hidden border-b border-[var(--line)] py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-10 px-4 sm:px-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <p className="font-[var(--font-mono)] text-[0.74rem] font-semibold uppercase tracking-[0.04em] text-[var(--rose)]">
            Cross-brand shade intelligence
          </p>
          <h1 className="mt-3 font-[var(--font-serif)] text-[clamp(2.5rem,5vw,4.2rem)] font-bold leading-[1.04]">
            Your shade,
            <br />
            but make it <em className="font-medium italic text-[var(--rose)]">perfect.</em>
          </h1>
          <p className="my-6 max-w-[48ch] text-[1.05rem] leading-relaxed text-[var(--lighting-ink-soft)]">
            Fifteen skin-tone rows, five formula houses, one lookup. Tell Shadecoded what you already wear, and we
            will find the closest reference everywhere else, tuned to your skin type and lighting.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onStartMatching}
              className="min-h-[48px] rounded-full bg-[var(--rose)] px-6 py-3 text-[0.95rem] font-semibold text-[#FBF9F5] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--rose-hover)]"
            >
              Start matching
            </button>
            <button
              type="button"
              onClick={onBrowseMatrix}
              className="min-h-[48px] rounded-full border border-[var(--lighting-ink)] bg-transparent px-6 py-3 text-[0.95rem] font-semibold text-[var(--lighting-ink)] transition-colors hover:border-[var(--rose)] hover:text-[var(--rose)]"
            >
              Browse the matrix
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3.5">
          <div
            ref={dialRef}
            className="relative flex aspect-square w-[min(82vw,310px)] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--lighting-card)] shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:w-[min(100%,380px)]"
          >
            <div
              className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[var(--line)]"
              aria-hidden="true"
            />
            <div className="absolute inset-0">
              {DIAL_PICKS.map((pick, index) => {
                const angle = (360 / DIAL_PICKS.length) * index;
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={`${pick.row.id}-${pick.brand.key}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Preview ${pick.brand.label} ${pick.row[pick.brand.key]}`}
                    aria-pressed={isSelected}
                    style={{
                      backgroundColor: swatchColor(pick.row.tone, pick.row.undertone),
                      transform: `rotate(${angle}deg) translate(0, -${dialRadius}px) rotate(${-angle}deg)`,
                    }}
                    className={`absolute left-1/2 top-1/2 -ml-4 -mt-4 h-8 w-8 rounded-full border-2 border-[var(--lighting-bg)] shadow-[0_3px_8px_rgba(26,26,26,0.18)] transition-transform sm:-ml-5 sm:-mt-5 sm:h-10 sm:w-10 ${
                      isSelected ? "ring-2 ring-[var(--rose)] ring-offset-2 ring-offset-[var(--lighting-card)]" : ""
                    }`}
                  />
                );
              })}
            </div>

            <div className="relative z-10 flex aspect-square w-[46%] flex-col items-center justify-center rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-2 text-center shadow-[0_4px_15px_rgba(0,0,0,0.06)]">
              <span className="font-[var(--font-mono)] text-[1.15rem] font-bold sm:text-[1.45rem]">
                {currentPick.row[currentPick.brand.key]}
              </span>
              <span className="mt-1 max-w-[110px] font-[var(--font-mono)] text-[0.62rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)] sm:text-[0.68rem]">
                {currentPick.brand.label}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-4 py-1.5 text-[0.78rem] font-medium text-[var(--lighting-ink-soft)] hover:border-[var(--rose)] hover:text-[var(--lighting-ink)]"
          >
            <span aria-hidden="true">{isPaused ? "▶" : "❚❚"}</span>
            <span>{isPaused ? "Resume shade dial" : "Pause shade dial"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
