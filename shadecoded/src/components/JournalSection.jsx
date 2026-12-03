import { useEffect, useRef, useState } from "react";
import { FEATURED_STORIES, JOURNAL_ARTICLES, JOURNAL_SWATCHES } from "../data/shadecodedData";

export default function JournalSection() {
  const [slideIndex, setSlideIndex] = useState(0);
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

  const currentStory = FEATURED_STORIES[slideIndex];

  const prevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + FEATURED_STORIES.length) % FEATURED_STORIES.length);
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % FEATURED_STORIES.length);
  };

  return (
    <section id="journal" className="border-b border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-8 max-w-[680px]">
          <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
            The Shadecoded journal
          </span>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-bold">
            Small notes for better shade decisions.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Short reads on undertones, formulas, and the light that changes how a match looks.
          </p>
        </div>

        <div
          aria-roledescription="carousel"
          aria-label="Featured journal stories"
          className="relative mb-10 overflow-hidden rounded-2xl shadow-[var(--shadow-card)]"
          style={{ background: currentStory.gradient }}
        >
          <div className="flex min-h-[280px] flex-col items-center justify-center px-12 py-10 text-center text-white sm:px-16">
            <div className="max-w-[620px]">
              <span className="mb-3 inline-block rounded-full bg-white px-3 py-1 font-[var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.03em] text-[#1A1A1A]">
                {currentStory.badge}
              </span>
              <h3 className="mb-3 font-[var(--font-serif)] text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-tight text-white">
                {currentStory.title}
              </h3>
              <p className="mb-6 text-[0.98rem] leading-relaxed text-white/95">{currentStory.description}</p>
              <a
                href={currentStory.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/85 px-5 py-2 text-[0.88rem] font-semibold text-white no-underline transition-colors hover:bg-white hover:text-[#1A1A1A]"
              >
                {currentStory.cta}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous featured story"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-lg text-white transition-colors hover:bg-black/55"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next featured story"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-lg text-white transition-colors hover:bg-black/55"
          >
            ›
          </button>

          <div className="flex justify-center gap-2 pb-4" role="tablist" aria-label="Choose featured story">
            {FEATURED_STORIES.map((story, idx) => {
              const isActive = idx === slideIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show story ${idx + 1}: ${story.title}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    isActive ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="flex min-h-[230px] flex-col rounded-2xl border border-[var(--line)] bg-[var(--lighting-card)] p-5.5 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[var(--rose-subtle)] px-2.5 py-0.5 font-[var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.02em] text-[var(--rose)]">
                  {article.tag}
                </span>
                <span className="font-[var(--font-mono)] text-[0.7rem] text-[var(--lighting-ink-soft)]">
                  {article.readTime}
                </span>
              </div>
              <h3 className="mb-2.5 mt-4 font-[var(--font-serif)] text-[1.35rem] font-bold leading-tight">
                {article.title}
              </h3>
              <p className="mb-5 text-[0.88rem] leading-relaxed text-[var(--lighting-ink-soft)]">
                {article.summary}
              </p>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-[40px] items-center text-[0.86rem] font-semibold text-[var(--rose)] no-underline underline-offset-4 hover:underline"
              >
                {article.cta}
              </a>
            </article>
          ))}
        </div>

        <h3 className="mb-3.5 mt-10 font-[var(--font-serif)] text-[1.35rem] font-bold">
          Foundation shade references
        </h3>
        <div
          aria-label="Foundation shade swatches"
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5"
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
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-white p-2 text-center shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-white p-1">
                <img
                  src={swatch.src}
                  alt={swatch.alt}
                  width={220}
                  height={220}
                  loading="lazy"
                  className="h-full w-full cursor-zoom-in object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>
              <span className="mt-1.5 pb-1 font-[var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.02em] text-[#1A1A1A]">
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
          aria-labelledby="swatchModalTitle"
          onClick={(event) => {
            if (event.target === event.currentTarget) handleClose();
          }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#0F0C0E]/85 p-5 sm:p-7"
        >
          <div className="w-[min(92vw,860px)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--lighting-bg)] shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-3.5">
              <h4 id="swatchModalTitle" className="m-0 font-[var(--font-serif)] text-[1.15rem] font-bold">
                {activeSwatch.alt}
              </h4>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close enlarged swatch"
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-transparent text-2xl leading-none text-[var(--lighting-ink)] hover:bg-[var(--lighting-card)]"
              >
                ×
              </button>
            </div>
            <div className="flex justify-center bg-[#141012] p-4">
              <img
                src={activeSwatch.src}
                alt={activeSwatch.alt}
                className="block max-h-[75vh] w-auto max-w-full rounded object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
