import { useEffect, useRef, useState } from "react";
import { JOURNAL_ARTICLES, JOURNAL_SWATCHES } from "../data/shadecodedData";

export default function JournalSection() {
  const [activeSwatch, setActiveSwatch] = useState(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!activeSwatch) return undefined;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveSwatch(null);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSwatch]);

  const handleClose = () => {
    setActiveSwatch(null);
    triggerRef.current?.focus();
  };

  return (
    <section id="journal" className="dotfield border-t border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-10 max-w-[640px]">
          <p className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.035em] text-[var(--rose)]">
            The Shadecoded journal
          </p>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-semibold">
            Small notes for better shade decisions.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Short reads on undertones, formulas, and the light that changes how a match looks.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="flex min-h-[230px] flex-col rounded border border-[var(--line)] bg-[var(--lighting-card)] p-5.5"
            >
              <div className="flex justify-between gap-3 font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.02em] text-[var(--rose)]">
                <span>{article.tag}</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="mb-2.5 mt-5 font-[var(--font-serif)] text-[1.35rem] font-semibold leading-tight">
                {article.title}
              </h3>
              <p className="mb-5 text-[0.88rem] leading-relaxed text-[var(--lighting-ink-soft)]">
                {article.summary}
              </p>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-[40px] items-center text-[0.84rem] font-semibold text-[var(--lighting-ink)] underline underline-offset-4 hover:text-[var(--rose)]"
              >
                {article.cta}
              </a>
            </article>
          ))}
        </div>

        <div
          aria-label="Foundation shade swatches"
          className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5"
        >
          {JOURNAL_SWATCHES.map((swatch) => (
            <button
              key={swatch.id}
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setActiveSwatch(swatch);
              }}
              aria-label={`Enlarge ${swatch.alt}`}
              className="group flex flex-col items-center bg-transparent p-0 text-center"
            >
              <img
                src={swatch.src}
                alt={swatch.alt}
                width={220}
                height={180}
                loading="lazy"
                className="h-[160px] w-full cursor-zoom-in rounded border border-[var(--line)] bg-[var(--lighting-card)] object-contain transition-transform group-hover:scale-[1.01]"
              />
              <span className="mt-2 font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
                {swatch.brand}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeSwatch && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged foundation swatch"
          onClick={(event) => {
            if (event.target === event.currentTarget) handleClose();
          }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#0F0C0E]/85 p-7"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close enlarged swatch"
            className="absolute right-5 top-4.5 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/45 bg-[#141012]/75 text-2xl leading-none text-white hover:border-[var(--rose)] hover:bg-[var(--rose)]"
          >
            ×
          </button>
          <img
            src={activeSwatch.src}
            alt={activeSwatch.alt}
            className="block max-h-[86vh] w-auto max-w-[min(92vw,1100px)] rounded border border-white/30 shadow-[0_18px_60px_rgba(0,0,0,0.38)]"
          />
        </div>
      )}
    </section>
  );
}
