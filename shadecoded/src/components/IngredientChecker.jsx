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

          <div className="mt-5">
            {selectedIngredients.length === 0 ? (
              <p className="m-0 text-[0.88rem] text-[var(--lighting-ink-soft)]">
                No ingredients selected yet. Open the selector above to inspect formulation flags.
              </p>
            ) : (
              selectedIngredients.map((term) => {
                const isWarn = WARN_WORDS.some((word) => term.includes(word));
                return (
                  <div key={term} className="flex items-start gap-3 border-t border-[var(--line)] py-3.5">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${
                        isWarn ? "bg-[var(--rose)]" : "bg-[var(--ok-dot)]"
                      }`}
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <strong className="text-[0.94rem]">{formatLabel(term)}</strong>
                        <span
                          className={`font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.03em] ${
                            isWarn ? "text-[var(--rose)]" : "text-[var(--ok-dot)]"
                          }`}
                        >
                          {isWarn ? "Watch flag" : "Well tolerated"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[0.86rem] text-[var(--lighting-ink-soft)]">{WATCHLIST[term]}</p>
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
