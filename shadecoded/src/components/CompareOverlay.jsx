import { useEffect, useMemo, useRef, useState } from "react";
import {
  BRANDS,
  LIGHTING_PRESETS,
  MATRIX,
  TONES,
  UNDERTONES,
  VISUALIZER_BRANDS,
  VISUALIZER_DETAILS,
  swatchColor,
} from "../data/shadecodedData";

function VisualizerCard({ brand, row, lightingFilter }) {
  const detail = VISUALIZER_DETAILS[brand.key];
  const shade = row[brand.key];
  const color = swatchColor(row.tone, row.undertone);

  return (
    <article className="min-w-0 rounded-2xl border border-[var(--line)] bg-[var(--lighting-card)] p-4.5 shadow-[var(--shadow-card)]">
      <span
        className={`inline-block rounded-full px-2.5 py-1 text-[0.67rem] font-bold uppercase tracking-[0.015em] ${
          detail.isValue
            ? "bg-[var(--gold-soft)] text-[var(--gold)]"
            : "bg-[var(--rose-soft)] text-[var(--rose)]"
        }`}
      >
        {detail.tier}
      </span>
      <h5 className="mt-3 mb-1 text-[1rem] font-semibold">{brand.label}</h5>
      <div className="font-[var(--font-mono)] text-[0.82rem] text-[var(--lighting-ink-soft)]">{shade}</div>
      <div
        className="my-4 flex h-[92px] items-center justify-center rounded-lg border border-black/15 transition-all duration-300"
        style={{ backgroundColor: color, filter: lightingFilter }}
      >
        <span className="rounded-full bg-[#1A1A1A]/75 px-3 py-1.5 font-[var(--font-mono)] text-[0.7rem] font-medium text-white">
          {row.tone} · {row.undertone}
        </span>
      </div>
      <dl className="m-0 grid gap-2 border-t border-[var(--line)] pt-3">
        <div className="flex justify-between gap-3 text-[0.72rem]">
          <dt className="uppercase tracking-[0.015em] text-[var(--lighting-ink-soft)]">Coverage</dt>
          <dd className="m-0 text-right font-semibold">{detail.coverage}</dd>
        </div>
        <div className="flex justify-between gap-3 text-[0.72rem]">
          <dt className="uppercase tracking-[0.015em] text-[var(--lighting-ink-soft)]">Finish</dt>
          <dd className="m-0 text-right font-semibold">{detail.finish}</dd>
        </div>
        <div className="flex justify-between gap-3 text-[0.72rem]">
          <dt className="uppercase tracking-[0.015em] text-[var(--lighting-ink-soft)]">Formula base</dt>
          <dd className="m-0 text-right font-semibold">{detail.base}</dd>
        </div>
        <div className="flex justify-between gap-3 text-[0.72rem]">
          <dt className="uppercase tracking-[0.015em] text-[var(--lighting-ink-soft)]">Best suited</dt>
          <dd className="m-0 text-right font-semibold">{detail.best}</dd>
        </div>
      </dl>
    </article>
  );
}

function SwatchCard({ item, isInTray, isTrayFull, onAddToTray, onTestInLight }) {
  return (
    <div
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData("text/plain", item.id);
      }}
      className="flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--lighting-card)] p-3 transition-all hover:-translate-y-0.5 hover:border-[var(--rose)] hover:shadow-md"
    >
      <div
        className="sample-hole relative mb-2.5 flex h-[70px] items-center justify-center rounded-lg border border-black/10"
        style={{ backgroundColor: item.color }}
      />
      <div className="flex flex-1 flex-col">
        <div className="text-[0.68rem] uppercase tracking-[0.03em] text-[var(--lighting-ink-soft)]">
          {item.brand.label}
        </div>
        <div className="font-[var(--font-mono)] text-[0.85rem] font-semibold">{item.shade}</div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={isInTray || isTrayFull}
            onClick={() => onAddToTray(item)}
            className="min-h-[36px] rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-3 py-1 text-[0.74rem] font-semibold text-[var(--lighting-ink)] hover:border-[var(--rose)] disabled:opacity-50"
          >
            {isInTray ? "In tray" : isTrayFull ? "Tray full" : "Add to tray"}
          </button>
          <button
            type="button"
            onClick={() => onTestInLight(item)}
            className="min-h-[36px] bg-transparent px-1 text-[0.74rem] font-semibold text-[var(--rose)] underline underline-offset-4"
          >
            Test in light
          </button>
        </div>
      </div>
    </div>
  );
}

function TrayCard({ item, onRemove }) {
  return (
    <div className="min-w-[215px] flex-none rounded-xl border border-[var(--line)] bg-[var(--lighting-bg)] p-3.5 shadow-xs">
      <div className="mb-2.5 flex items-center gap-2.5">
        <span
          className="h-[26px] w-[26px] flex-none rounded-full border border-[var(--line)]"
          style={{ backgroundColor: item.color }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[0.8rem] font-semibold leading-tight">{item.brand.label}</div>
          <div className="font-[var(--font-mono)] text-[0.76rem] text-[var(--lighting-ink-soft)]">{item.shade}</div>
        </div>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.brand.label} ${item.shade}`}
          className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full bg-transparent text-lg leading-none text-[var(--lighting-ink-soft)] hover:bg-[var(--lighting-card)] hover:text-[var(--lighting-ink)]"
        >
          ×
        </button>
      </div>
      <div className="border-t border-[var(--line)] py-1.5 text-[0.78rem]">
        <span className="mb-0.5 block text-[0.64rem] uppercase tracking-[0.015em] text-[var(--rose)]">
          Key ingredients
        </span>
        <span className="text-[var(--lighting-ink)]">{item.ingredients || "None listed"}</span>
      </div>
      <div className="border-t border-[var(--line)] py-1.5 text-[0.78rem]">
        <span className="mb-0.5 block text-[0.64rem] uppercase tracking-[0.015em] text-[var(--rose)]">
          Best suited for
        </span>
        <span className="text-[var(--lighting-ink)]">{item.bestFor || "All skin types"}</span>
      </div>
    </div>
  );
}

export default function CompareOverlay({ isOpen, onOpen, onClose, openerRef }) {
  const closeBtnRef = useRef(null);

  const catalog = useMemo(
    () =>
      MATRIX.flatMap((row) =>
        BRANDS.map((brand) => ({
          id: `${row.tone}|${row.undertone}|${brand.key}`,
          row,
          brand,
          shade: row[brand.key],
          color: swatchColor(row.tone, row.undertone),
          ingredients: brand.ingredients,
          bestFor: brand.bestFor,
          tone: row.tone,
          undertone: row.undertone,
        }))
      ),
    []
  );

  const defaultSelected = useMemo(
    () =>
      catalog.find((item) => item.brand.key === "nars" && item.tone === "Medium" && item.undertone === "Warm") ||
      catalog[0],
    [catalog]
  );

  const [activeLightingKey, setActiveLightingKey] = useState(LIGHTING_PRESETS[0].key);
  const [selectedVisualizerId, setSelectedVisualizerId] = useState(defaultSelected.id);
  const [visualizerSearch, setVisualizerSearch] = useState("");
  const [filterTone, setFilterTone] = useState("");
  const [filterUndertone, setFilterUndertone] = useState("");
  const [filterBrand, setFilterBrand] = useState("");
  const [trayIds, setTrayIds] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        openerRef?.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, openerRef]);

  const activeLighting = useMemo(
    () => LIGHTING_PRESETS.find((preset) => preset.key === activeLightingKey) || LIGHTING_PRESETS[0],
    [activeLightingKey]
  );

  const selectedVisualizerItem = useMemo(
    () => catalog.find((item) => item.id === selectedVisualizerId) || defaultSelected,
    [catalog, selectedVisualizerId, defaultSelected]
  );

  const visualizerMatches = useMemo(() => {
    const query = visualizerSearch.trim().toLowerCase();
    if (!query) return catalog;
    return catalog.filter((item) =>
      [item.brand.label, item.shade, item.tone, item.undertone].join(" ").toLowerCase().includes(query)
    );
  }, [catalog, visualizerSearch]);

  const filteredSwatches = useMemo(() => {
    return catalog.filter((item) => {
      if (filterTone && item.tone !== filterTone) return false;
      if (filterUndertone && item.undertone !== filterUndertone) return false;
      if (filterBrand && item.brand.key !== filterBrand) return false;
      return true;
    });
  }, [catalog, filterTone, filterUndertone, filterBrand]);

  const trayItems = useMemo(
    () => trayIds.map((id) => catalog.find((item) => item.id === id)).filter(Boolean),
    [catalog, trayIds]
  );

  const addToTray = (item) => {
    setTrayIds((prev) => {
      if (prev.length >= 6 || prev.includes(item.id)) return prev;
      return [...prev, item.id];
    });
  };

  const removeFromTray = (id) => {
    setTrayIds((prev) => prev.filter((itemId) => itemId !== id));
  };

  const handleClose = () => {
    onClose();
    openerRef?.current?.focus();
  };

  return (
    <>
      <section id="compare" className="dotfield border-b border-[var(--line)] py-14 sm:py-18">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
          <div className="mb-8 max-w-[680px]">
            <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
              Step 02: Browse
            </span>
            <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-bold">
              Compare brands side by side.
            </h2>
            <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
              Open the full comparison view to filter every shade across all five brands, then line results up in a
              persistent tray.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[var(--line)] bg-[var(--lighting-card)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <div>
              <p className="m-0 font-[var(--font-mono)] text-[0.9rem] font-semibold text-[var(--rose)]">
                75 shade-brand combinations across 5 formulas
              </p>
              <p className="mt-1.5 max-w-[48ch] text-[0.88rem] leading-relaxed text-[var(--lighting-ink-soft)]">
                Opens a dedicated full-screen view with filters and a persistent comparison tray, keeping browsing out of
                the way of the rest of the page.
              </p>
            </div>
            <button
              ref={openerRef}
              type="button"
              onClick={onOpen}
              className="min-h-[48px] rounded-full bg-[var(--rose)] px-6 py-3 text-[0.95rem] font-semibold text-[#FBF9F5] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--rose-hover)]"
            >
              Browse &amp; Compare Products
            </button>
          </div>
        </div>
      </section>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compareOverlayTitle"
          className="fixed inset-0 z-[200] flex flex-col bg-[var(--lighting-bg)] text-[var(--lighting-ink)]"
        >
          <div className="flex flex-none items-center justify-between border-b border-[var(--line)] bg-[var(--lighting-card)] px-4 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="reference-dots" aria-hidden="true" />
              <h3 id="compareOverlayTitle" className="font-[var(--font-serif)] text-[1.25rem] font-bold">
                Browse &amp; compare
              </h3>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close comparison view"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-transparent text-2xl leading-none text-[var(--lighting-ink)] hover:bg-[var(--lighting-bg)]"
            >
              ×
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-6">
            <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
              <div
                aria-labelledby="visualizerTitle"
                className="mb-8 rounded-2xl border border-[var(--line)] bg-[var(--lighting-card)] p-5 shadow-[var(--shadow-card)] sm:p-7"
              >
                <div className="mb-5 flex flex-col justify-between gap-5 border-b border-[var(--line)] pb-5 md:flex-row md:items-end">
                  <div>
                    <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
                      Lighting simulation engine
                    </span>
                    <h4 id="visualizerTitle" className="mt-2 font-[var(--font-serif)] text-[1.25rem] font-bold">
                      {activeLighting.label} ({activeLighting.temperature}): {activeLighting.title}
                    </h4>
                    <p className="mt-1.5 max-w-[68ch] text-[0.84rem] text-[var(--lighting-ink-soft)]">
                      {activeLighting.note}
                    </p>
                  </div>

                  <div className="grid min-w-0 gap-2 md:min-w-[300px]">
                    <label htmlFor="visualizerSearch" className="sr-only">
                      Search foundation shades
                    </label>
                    <div className="flex min-h-[44px] items-center rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 focus-within:border-[var(--rose)]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="mr-2 h-4 w-4 flex-none fill-none stroke-[var(--lighting-ink-soft)]"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                      </svg>
                      <input
                        id="visualizerSearch"
                        type="search"
                        value={visualizerSearch}
                        onChange={(event) => setVisualizerSearch(event.target.value)}
                        placeholder="Search brand, shade, tone..."
                        className="w-full border-0 bg-transparent py-2 text-[0.84rem] text-[var(--lighting-ink)] placeholder:text-[var(--lighting-ink-soft)] focus:outline-none"
                      />
                    </div>
                    <label htmlFor="visualizerFoundation" className="sr-only">
                      Choose a foundation shade row to test
                    </label>
                    <select
                      id="visualizerFoundation"
                      value={selectedVisualizerItem.id}
                      onChange={(event) => setSelectedVisualizerId(event.target.value)}
                      className="min-h-[44px] w-full rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-4 py-2 text-[0.86rem] text-[var(--lighting-ink)]"
                    >
                      {visualizerMatches.length > 0 ? (
                        visualizerMatches.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.brand.label} · {item.shade}
                          </option>
                        ))
                      ) : (
                        <option value="" disabled>
                          No shades found
                        </option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Choose lighting">
                  {LIGHTING_PRESETS.map((preset) => {
                    const isSelected = preset.key === activeLighting.key;
                    return (
                      <button
                        key={preset.key}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setActiveLightingKey(preset.key)}
                        className={`min-h-[44px] rounded-full border px-4 py-2 text-[0.8rem] font-semibold transition-colors ${
                          isSelected
                            ? "border-[var(--rose)] bg-[var(--rose)] text-[#FBF9F5]"
                            : "border-[var(--line)] bg-[var(--lighting-bg)] text-[var(--lighting-ink)] hover:border-[var(--rose)]"
                        }`}
                      >
                        {preset.label} ({preset.temperature})
                      </button>
                    );
                  })}
                </div>

                <div
                  aria-live="polite"
                  className="grid grid-cols-1 gap-4 rounded-xl border border-[var(--line)] bg-[var(--lighting-bg)] p-4 sm:p-5 md:grid-cols-3"
                >
                  {VISUALIZER_BRANDS.map((brand) => (
                    <VisualizerCard
                      key={brand.key}
                      brand={brand}
                      row={selectedVisualizerItem.row}
                      lightingFilter={activeLighting.filter}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-end">
                <div>
                  <label
                    htmlFor="filterTone"
                    className="mb-1.5 block font-[var(--font-mono)] text-[0.72rem] uppercase text-[var(--lighting-ink-soft)]"
                  >
                    Tone depth
                  </label>
                  <select
                    id="filterTone"
                    value={filterTone}
                    onChange={(event) => setFilterTone(event.target.value)}
                    className="min-h-[44px] w-full rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-4 py-2 text-[0.86rem] text-[var(--lighting-ink)] lg:w-auto"
                  >
                    <option value="">All tones</option>
                    {TONES.map((toneOption) => (
                      <option key={toneOption} value={toneOption}>
                        {toneOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filterUndertone"
                    className="mb-1.5 block font-[var(--font-mono)] text-[0.72rem] uppercase text-[var(--lighting-ink-soft)]"
                  >
                    Undertone
                  </label>
                  <select
                    id="filterUndertone"
                    value={filterUndertone}
                    onChange={(event) => setFilterUndertone(event.target.value)}
                    className="min-h-[44px] w-full rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-4 py-2 text-[0.86rem] text-[var(--lighting-ink)] lg:w-auto"
                  >
                    <option value="">All undertones</option>
                    {UNDERTONES.map((uOption) => (
                      <option key={uOption} value={uOption}>
                        {uOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filterBrand"
                    className="mb-1.5 block font-[var(--font-mono)] text-[0.72rem] uppercase text-[var(--lighting-ink-soft)]"
                  >
                    Brand
                  </label>
                  <select
                    id="filterBrand"
                    value={filterBrand}
                    onChange={(event) => setFilterBrand(event.target.value)}
                    className="min-h-[44px] w-full rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-4 py-2 text-[0.86rem] text-[var(--lighting-ink)] lg:w-auto"
                  >
                    <option value="">All brands</option>
                    {BRANDS.map((brandOption) => (
                      <option key={brandOption.key} value={brandOption.key}>
                        {brandOption.label}
                      </option>
                    ))}
                  </select>
                </div>

                {(filterTone || filterUndertone || filterBrand) && (
                  <button
                    type="button"
                    onClick={() => {
                      setFilterTone("");
                      setFilterUndertone("");
                      setFilterBrand("");
                    }}
                    className="min-h-[44px] rounded-full border border-[var(--line)] bg-transparent px-4 py-2 text-[0.82rem] font-semibold text-[var(--rose)] hover:border-[var(--rose)]"
                  >
                    Clear filters
                  </button>
                )}
              </div>

              {filteredSwatches.length > 0 ? (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {filteredSwatches.map((item) => (
                    <SwatchCard
                      key={item.id}
                      item={item}
                      isInTray={trayIds.includes(item.id)}
                      isTrayFull={trayIds.length >= 6}
                      onAddToTray={addToTray}
                      onTestInLight={(chosen) => {
                        setSelectedVisualizerId(chosen.id);
                        setVisualizerSearch("");
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--line)] bg-[var(--lighting-card)] p-6 text-center text-[0.9rem] text-[var(--lighting-ink-soft)]">
                  No foundation swatches match the current tone, undertone, and brand filters. Clear a filter above to
                  view shades again.
                </div>
              )}
            </div>
          </div>

          <div className="max-h-[36vh] flex-none overflow-y-auto border-t border-[var(--line)] bg-[var(--lighting-card)] py-3.5 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
            <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="m-0 font-[var(--font-serif)] text-[0.98rem] font-bold">
                    Comparison Tray ({trayItems.length}/6)
                  </h4>
                  <p className="m-0 text-[0.76rem] text-[var(--lighting-ink-soft)]">
                    Drag or add swatches above to compare up to 6 shades, ingredients included.
                  </p>
                </div>
                {trayItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setTrayIds([])}
                    className="min-h-[36px] rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 py-1 text-[0.76rem] font-semibold text-[var(--lighting-ink)] hover:border-[var(--rose)] hover:text-[var(--rose)]"
                  >
                    Clear Tray
                  </button>
                )}
              </div>
              <div
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setIsDragOver(false);
                  const droppedId = event.dataTransfer.getData("text/plain");
                  const droppedItem = catalog.find((item) => item.id === droppedId);
                  if (droppedItem) addToTray(droppedItem);
                }}
                className={`flex min-h-[96px] items-stretch gap-3 overflow-x-auto rounded-xl border-2 border-dashed p-3 transition-colors ${
                  isDragOver
                    ? "border-[var(--rose)] bg-[var(--rose-subtle)]"
                    : "border-[var(--line)] bg-[var(--lighting-bg)]"
                }`}
              >
                {trayItems.length === 0 ? (
                  <span className="m-auto text-[0.84rem] text-[var(--lighting-ink-soft)]">
                    Drag swatches here or select Add to tray above to compare up to 6 shades.
                  </span>
                ) : (
                  trayItems.map((item) => <TrayCard key={item.id} item={item} onRemove={removeFromTray} />)
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
