import { useState } from "react";
import {
  BRAND_KEY_MAP,
  BRAND_PRODUCTS,
  BRANDS,
  MATRIX,
  SKIN_TYPES,
  TONES,
  UNDERTONES,
  findRow,
  swatchColor,
} from "../data/shadecodedData";

const STEPS = [
  { step: 1, title: "Your tone", subtitle: "Skin tone & undertone" },
  { step: 2, title: "Your skin", subtitle: "Type & finish" },
  { step: 3, title: "Current product", subtitle: "Brand & shade" },
  { step: 4, title: "Your matches", subtitle: "Cross-brand results" },
];

function ChipButton({ label, isSelected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`min-h-[44px] rounded-full border px-4.5 py-2 text-[0.88rem] font-medium transition-all ${
        isSelected
          ? "border-[var(--lighting-ink)] bg-[var(--lighting-ink)] text-[var(--lighting-bg)] shadow-sm"
          : "border-[var(--line)] bg-[var(--lighting-bg)] text-[var(--lighting-ink)] hover:-translate-y-0.5 hover:border-[var(--rose)] hover:text-[var(--rose)]"
      }`}
    >
      {label}
    </button>
  );
}

function BrandMatchCard({ brand, row }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-[var(--line)] bg-[var(--lighting-card)] p-4 text-center shadow-[var(--shadow-card)]">
      <img
        src={brand.image}
        alt={`${brand.label} foundation product`}
        width={300}
        height={140}
        loading="lazy"
        className="mb-3 h-[140px] w-full rounded-xl border border-[var(--line)] bg-[var(--lighting-bg)] object-cover"
      />
      <div
        className="mb-2 h-8 w-8 flex-none rounded-full border border-[var(--line)]"
        style={{ backgroundColor: swatchColor(row.tone, row.undertone) }}
        aria-hidden="true"
      />
      <span className="mb-1 block font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
        {brand.label}
      </span>
      <strong className="font-[var(--font-mono)] text-[0.95rem] font-semibold text-[var(--lighting-ink)]">
        {row[brand.key]}
      </strong>
    </div>
  );
}

export default function ShadeMatcher({
  matcherState,
  onUpdateMatcher,
  activeStep,
  onStepChange,
  onOpenCompare,
}) {
  const [stepError, setStepError] = useState("");
  const { tone, undertone, skinType, ownsMakeup, currentBrand, currentProduct, currentShade } = matcherState;

  const canReachStep = (targetStep) => {
    if (targetStep >= 2 && (!tone || !undertone)) return false;
    if (targetStep >= 3 && !skinType) return false;
    if (targetStep >= 4 && (ownsMakeup === null || (ownsMakeup && (!currentBrand || !currentProduct)))) {
      return false;
    }
    return true;
  };

  const handleGoToStep = (targetStep) => {
    setStepError("");
    onStepChange(targetStep);
  };

  const handleNextFromStep1 = () => {
    if (!tone || !undertone) {
      setStepError("Pick both a skin tone depth and an undertone to continue.");
      return;
    }
    handleGoToStep(2);
  };

  const handleNextFromStep2 = () => {
    if (!skinType) {
      setStepError("Pick a skin type to continue.");
      return;
    }
    handleGoToStep(3);
  };

  const handleNextFromStep3 = () => {
    if (ownsMakeup === null) {
      setStepError("Select whether you currently own a makeup product to continue.");
      return;
    }
    if (ownsMakeup && (!currentBrand || !currentProduct)) {
      setStepError("Pick both the brand and product you currently use to continue.");
      return;
    }
    handleGoToStep(4);
  };

  const availableShades = currentBrand
    ? [...new Set(MATRIX.map((row) => row[BRAND_KEY_MAP[currentBrand]]))]
    : [];

  const matchedRow = tone && undertone ? findRow(tone, undertone) : null;
  const matchedSkin = SKIN_TYPES.find((s) => s.key === skinType);
  const progressPercent = (activeStep / STEPS.length) * 100;

  return (
    <section id="matcher" className="border-b border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-8 max-w-[680px]">
          <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
            Step 01: Guided match
          </span>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-bold">
            Find your shade in four steps.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Pick what you already own, tell us your skin type, add what you currently wear, and we will cross the
            matrix for every other brand.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--lighting-bg)] shadow-[var(--shadow-card)]">
          <div className="h-1.5 w-full bg-[var(--line)]" aria-hidden="true">
            <div
              className="h-full bg-[var(--rose)] transition-[width] duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Matcher steps"
            className="grid grid-cols-2 gap-2 border-b border-[var(--line)] bg-[var(--lighting-card)] p-2.5 lg:grid-cols-4"
          >
            {STEPS.map((item) => {
              const isActive = activeStep === item.step;
              const isReachable = canReachStep(item.step);
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  disabled={!isReachable}
                  onClick={() => isReachable && handleGoToStep(item.step)}
                  className={`flex min-h-[52px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                    isActive
                      ? "border-[var(--line)] bg-[var(--lighting-bg)] shadow-xs"
                      : isReachable
                        ? "border-transparent bg-transparent opacity-75 hover:bg-[var(--lighting-bg)]/60 hover:opacity-100"
                        : "border-transparent bg-transparent opacity-45"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 flex-none items-center justify-center rounded-full font-[var(--font-mono)] text-[0.76rem] font-semibold ${
                      isActive
                        ? "bg-[var(--rose)] text-[#FBF9F5]"
                        : "bg-[var(--line)] text-[var(--lighting-ink)]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="min-w-0">
                    <strong className="block truncate text-[0.88rem] text-[var(--lighting-ink)]">{item.title}</strong>
                    <span className="block truncate text-[0.76rem] text-[var(--lighting-ink-soft)]">
                      {item.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-8">
            {activeStep === 1 && (
              <div>
                <p className="mb-3 block font-[var(--font-mono)] text-[0.8rem] uppercase tracking-[0.03em] text-[var(--lighting-ink-soft)]">
                  Skin tone depth
                </p>
                <div className="mb-6 flex flex-wrap gap-2.5">
                  {TONES.map((t) => (
                    <ChipButton
                      key={t}
                      label={t}
                      isSelected={tone === t}
                      onClick={() => {
                        setStepError("");
                        onUpdateMatcher({ tone: t });
                      }}
                    />
                  ))}
                </div>

                <p className="mb-3 block font-[var(--font-mono)] text-[0.8rem] uppercase tracking-[0.03em] text-[var(--lighting-ink-soft)]">
                  Undertone
                </p>
                <div className="mb-6 flex flex-wrap gap-2.5">
                  {UNDERTONES.map((u) => (
                    <ChipButton
                      key={u}
                      label={u}
                      isSelected={undertone === u}
                      onClick={() => {
                        setStepError("");
                        onUpdateMatcher({ undertone: u });
                      }}
                    />
                  ))}
                </div>

                {stepError && (
                  <p role="alert" className="mb-4 text-[0.88rem] font-medium text-[var(--rose)]">
                    {stepError}
                  </p>
                )}

                <div className="mt-4 flex justify-end border-t border-[var(--line)] pt-4">
                  <button
                    type="button"
                    onClick={handleNextFromStep1}
                    className="min-h-[44px] rounded-full bg-[var(--rose)] px-6 py-2.5 text-[0.88rem] font-semibold text-[#FBF9F5] transition-colors hover:bg-[var(--rose-hover)]"
                  >
                    Next: skin type →
                  </button>
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div>
                <p className="mb-3 block font-[var(--font-mono)] text-[0.8rem] uppercase tracking-[0.03em] text-[var(--lighting-ink-soft)]">
                  Skin type
                </p>
                <div className="mb-6 flex flex-wrap gap-2.5">
                  {SKIN_TYPES.map((s) => (
                    <ChipButton
                      key={s.key}
                      label={s.key}
                      isSelected={skinType === s.key}
                      onClick={() => {
                        setStepError("");
                        onUpdateMatcher({ skinType: s.key });
                      }}
                    />
                  ))}
                </div>

                {stepError && (
                  <p role="alert" className="mb-4 text-[0.88rem] font-medium text-[var(--rose)]">
                    {stepError}
                  </p>
                )}

                <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(1)}
                    className="min-h-[44px] rounded-full border border-[var(--line)] bg-transparent px-5 py-2 text-[0.86rem] font-medium text-[var(--lighting-ink-soft)] hover:border-[var(--rose)] hover:text-[var(--lighting-ink)]"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextFromStep2}
                    className="min-h-[44px] rounded-full bg-[var(--rose)] px-6 py-2.5 text-[0.88rem] font-semibold text-[#FBF9F5] transition-colors hover:bg-[var(--rose-hover)]"
                  >
                    Next: what you use now →
                  </button>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div>
                <p className="mb-3 block font-[var(--font-mono)] text-[0.8rem] uppercase tracking-[0.03em] text-[var(--lighting-ink-soft)]">
                  Do you currently own a makeup product?
                </p>
                <div className="mb-6 flex flex-wrap gap-2.5">
                  <ChipButton
                    label="Yes, I have a product"
                    isSelected={ownsMakeup === true}
                    onClick={() => {
                      setStepError("");
                      onUpdateMatcher({ ownsMakeup: true });
                    }}
                  />
                  <ChipButton
                    label="No, I'm starting fresh"
                    isSelected={ownsMakeup === false}
                    onClick={() => {
                      setStepError("");
                      onUpdateMatcher({
                        ownsMakeup: false,
                        currentBrand: null,
                        currentProduct: null,
                        currentShade: "",
                      });
                    }}
                  />
                </div>

                {ownsMakeup && (
                  <div>
                    <p className="mb-2.5 block font-[var(--font-mono)] text-[0.8rem] uppercase tracking-[0.03em] text-[var(--lighting-ink-soft)]">
                      Brand currently using
                    </p>
                    <div className="mb-6 flex flex-wrap gap-2.5">
                      {Object.keys(BRAND_PRODUCTS).map((brandName) => (
                        <ChipButton
                          key={brandName}
                          label={brandName}
                          isSelected={currentBrand === brandName}
                          onClick={() => {
                            setStepError("");
                            onUpdateMatcher({
                              currentBrand: brandName,
                              currentProduct: null,
                              currentShade: "",
                            });
                          }}
                        />
                      ))}
                    </div>

                    <p className="mb-2.5 block font-[var(--font-mono)] text-[0.8rem] uppercase tracking-[0.03em] text-[var(--lighting-ink-soft)]">
                      Product from that brand
                    </p>
                    <div className="mb-6 flex flex-wrap gap-2.5">
                      {currentBrand ? (
                        BRAND_PRODUCTS[currentBrand].map((productName) => (
                          <ChipButton
                            key={productName}
                            label={productName}
                            isSelected={currentProduct === productName}
                            onClick={() => {
                              setStepError("");
                              onUpdateMatcher({ currentProduct: productName });
                            }}
                          />
                        ))
                      ) : (
                        <span className="text-[0.85rem] text-[var(--lighting-ink-soft)]">Pick a brand first.</span>
                      )}
                    </div>

                    <label
                      htmlFor="currentShadeSelect"
                      className="mb-2.5 block font-[var(--font-mono)] text-[0.8rem] uppercase tracking-[0.03em] text-[var(--lighting-ink-soft)]"
                    >
                      Shade of that product
                    </label>
                    <select
                      id="currentShadeSelect"
                      disabled={!currentBrand}
                      value={currentShade}
                      onChange={(event) => onUpdateMatcher({ currentShade: event.target.value })}
                      className="mb-5 min-h-[44px] w-full max-w-[480px] rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-4 py-2.5 text-[0.88rem] text-[var(--lighting-ink)] disabled:opacity-50"
                    >
                      <option value="">{currentBrand ? "Select a shade..." : "Pick a brand first..."}</option>
                      {availableShades.map((shadeOption) => (
                        <option key={shadeOption} value={shadeOption}>
                          {shadeOption}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {stepError && (
                  <p role="alert" className="mb-4 text-[0.88rem] font-medium text-[var(--rose)]">
                    {stepError}
                  </p>
                )}

                <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(2)}
                    className="min-h-[44px] rounded-full border border-[var(--line)] bg-transparent px-5 py-2 text-[0.86rem] font-medium text-[var(--lighting-ink-soft)] hover:border-[var(--rose)] hover:text-[var(--lighting-ink)]"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextFromStep3}
                    className="min-h-[44px] rounded-full bg-[var(--rose)] px-6 py-2.5 text-[0.88rem] font-semibold text-[#FBF9F5] transition-colors hover:bg-[var(--rose-hover)]"
                  >
                    See my matches →
                  </button>
                </div>
              </div>
            )}

            {activeStep === 4 && (
              <div>
                {matchedRow ? (
                  <>
                    <div className="mb-5">
                      <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
                        Match Verified
                      </span>
                      <h3 className="mt-1.5 font-[var(--font-serif)] text-[1.45rem] font-bold">
                        Cross-Brand Matches for {tone} · {undertone}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-5">
                      {BRANDS.map((brand) => (
                        <BrandMatchCard key={brand.key} brand={brand} row={matchedRow} />
                      ))}
                    </div>

                    {matchedSkin && (
                      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--lighting-card)] px-4.5 py-3.5 text-[0.88rem] text-[var(--lighting-ink)]">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-5 w-5 flex-none fill-none stroke-[var(--rose)]"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                        </svg>
                        <div>
                          <strong>{matchedSkin.key} skin guidance:</strong> Reach for a{" "}
                          <em>{matchedSkin.finish.toLowerCase()}</em>. Recommended formula:{" "}
                          <strong>{matchedSkin.example}</strong>.
                        </div>
                      </div>
                    )}

                    {(currentBrand || currentProduct || currentShade) && (
                      <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--lighting-card)] px-4.5 py-3.5 text-[0.88rem] text-[var(--lighting-ink)]">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-5 w-5 flex-none fill-none stroke-[var(--rose)]"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                        <div>
                          Anchored against your current product:{" "}
                          <strong>
                            {currentBrand || "Brand"}
                            {currentProduct ? ` · ${currentProduct}` : ""}
                            {currentShade ? ` · ${currentShade}` : ""}
                          </strong>
                          .
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-[0.92rem] text-[var(--lighting-ink-soft)]">
                    No exact row found for that tone and undertone combination yet.
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(3)}
                    className="min-h-[44px] rounded-full border border-[var(--line)] bg-transparent px-5 py-2 text-[0.86rem] font-medium text-[var(--lighting-ink-soft)] hover:border-[var(--rose)] hover:text-[var(--lighting-ink)]"
                  >
                    ← Adjust inputs
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCompare}
                    className="min-h-[44px] rounded-full bg-[var(--rose)] px-6 py-2.5 text-[0.88rem] font-semibold text-[#FBF9F5] transition-colors hover:bg-[var(--rose-hover)]"
                  >
                    Browse in matrix →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
