import { useEffect, useRef, useState } from "react";
import { INGREDIENT_LIST, WARN_WORDS, WATCHLIST } from "../data/shadecodedData";

function formatLabel(term) {
  return term.charAt(0).toUpperCase() + term.slice(1);
}

export default function IngredientChecker() {
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      searchInputRef.current?.focus();
    }
  }, [isOpen]);

  const filteredIngredients = INGREDIENT_LIST.filter((name) =>
    name.includes(searchQuery.trim().toLowerCase())
  );

  const toggleIngredient = (name) => {
    setSelectedIngredients((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  return (
    <section id="ingredients" className="dotfield border-b border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-8 max-w-[680px]">
          <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
            Step 04: Check the formula
          </span>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-bold">
            Scan for what your skin reacts to.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Select ingredients from the standard formulation list to check for known sensitivity or pore-clogging
            triggers.
          </p>
        </div>

        <div className="max-w-[720px] rounded-2xl border border-[var(--line)] bg-[var(--lighting-bg)] p-5 shadow-[var(--shadow-card)] sm:p-6">
          <div ref={containerRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex min-h-[46px] w-full items-center justify-between rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-4.5 py-3 text-left text-[0.9rem] text-[var(--lighting-ink)] hover:border-[var(--rose)]"
            >
              <span>
                {selectedIngredients.length > 0
                  ? `${selectedIngredients.length} ingredient${selectedIngredients.length > 1 ? "s" : ""} selected`
                  : "Select ingredients..."}
              </span>
              <span aria-hidden="true" className="ml-3 text-[0.78rem] text-[var(--rose)]">
                ▾
              </span>
            </button>

            {isOpen && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 max-h-[320px] rounded-xl border border-[var(--line)] bg-[var(--lighting-card)] p-3 shadow-[0_12px_30px_rgba(0,0,0,0.14)]">
                <label htmlFor="ingSearchInput" className="sr-only">
                  Search ingredients
                </label>
                <input
                  ref={searchInputRef}
                  id="ingSearchInput"
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search ingredients..."
                  className="mb-2.5 min-h-[42px] w-full rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-4 py-2 text-[0.86rem] text-[var(--lighting-ink)] placeholder:text-[var(--lighting-ink-soft)]"
                />
                <div role="listbox" aria-multiselectable="true" className="max-h-[220px] overflow-y-auto">
                  {filteredIngredients.length === 0 ? (
                    <p className="p-2 text-[0.86rem] text-[var(--lighting-ink-soft)]">No ingredients match.</p>
                  ) : (
                    filteredIngredients.map((name) => {
                      const checked = selectedIngredients.includes(name);
                      return (
                        <label
                          key={name}
                          className="flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.86rem] hover:bg-[var(--lighting-bg)]"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleIngredient(name)}
                            className="h-4 w-4 accent-[var(--rose)]"
                          />
                          <span>{formatLabel(name)}</span>
                        </label>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {selectedIngredients.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedIngredients.map((name) => (
                <span
                  key={name}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--lighting-card)] py-1 pl-3.5 pr-2 text-[0.82rem]"
                >
                  <span>{formatLabel(name)}</span>
                  <button
                    type="button"
                    onClick={() => toggleIngredient(name)}
                    aria-label={`Remove ${name}`}
                    className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded-full bg-transparent text-base leading-none text-[var(--lighting-ink-soft)] hover:text-[var(--lighting-ink)]"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="mt-5 grid gap-2.5">
            {selectedIngredients.length === 0 ? (
              <p className="m-0 text-[0.88rem] text-[var(--lighting-ink-soft)]">
                Select one or more ingredients above to check for known sensitivity or safety notes.
              </p>
            ) : (
              selectedIngredients.map((term) => {
                const isWarn = WARN_WORDS.some((word) => term.includes(word));
                return (
                  <div
                    key={term}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                      isWarn
                        ? "border-[var(--warn-border)] bg-[var(--warn-bg)]"
                        : "border-[var(--ok-border)] bg-[var(--ok-bg)]"
                    }`}
                  >
                    {isWarn ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="mt-0.5 h-5 w-5 flex-none fill-none stroke-[var(--rose)]"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                      </svg>
                    ) : (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="mt-0.5 h-5 w-5 flex-none fill-none stroke-[var(--ok-dot)]"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <strong className="text-[0.94rem] text-[var(--lighting-ink)]">{formatLabel(term)}</strong>
                        <span
                          className={`font-[var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.03em] ${
                            isWarn ? "text-[var(--rose)]" : "text-[var(--ok-dot)]"
                          }`}
                        >
                          {isWarn ? "Watch flag" : "Well tolerated"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[0.86rem] text-[var(--lighting-ink)]">{WATCHLIST[term]}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
