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
  { step: 3, title: "What you use now", subtitle: "Current brand & shade" },
  { step: 4, title: "Your matches", subtitle: "Every brand, matched" },
];

function ChipButton({ label, isSelected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`min-h-[44px] rounded-full border px-4 py-2 text-[0.86rem] transition-colors ${
        isSelected
          ? "border-[var(--lighting-ink)] bg-[var(--lighting-ink)] text-[var(--lighting-bg)]"
          : "border-[var(--line)] bg-[var(--lighting-bg)] text-[var(--lighting-ink)] hover:border-[var(--rose)]"
      }`}
    >
      {label}
    </button>
  );
}

function BrandMatchCard({ brand, row }) {
  return (
    <div className="flex flex-col gap-2 rounded border border-[var(--line)] bg-[var(--lighting-bg)] p-4">
      <img
        src={brand.image}
        alt={`${brand.label} foundation product`}
        width={300}
        height={150}
        loading="lazy"
        className="h-[150px] w-full rounded-[3px] border border-[var(--line)] bg-[var(--lighting-card)] object-cover"
      />
      <div
        className="h-[34px] w-[34px] rounded-full border border-[var(--line)]"
        style={{ backgroundColor: swatchColor(row.tone, row.undertone) }}
        aria-hidden="true"
      />
      <span className="text-[0.72rem] uppercase tracking-[0.015em] text-[var(--lighting-ink-soft)]">
        {brand.label}
      </span>
      <span className="font-[var(--font-mono)] text-[0.92rem] font-semibold text-[var(--lighting-ink)]">
        {row[brand.key]}
      </span>
    </div>
  );
}

export default function ShadeMatcher({ matcherState, onUpdateMatcher, activeStep, onStepChange }) {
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

  return (
    <section id="matcher" className="border-t border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-10 max-w-[640px]">
          <p className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.035em] text-[var(--rose)]">
            Step 01: Guided match
          </p>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-semibold">
            Find your shade in four steps.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Pick what you already own, tell us your skin type, add what you currently wear, and we will cross the
            matrix for every other brand.
          </p>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded border border-[var(--line)] bg-[var(--lighting-card)] shadow-[var(--shadow-card)] md:grid-cols-[230px_1fr]">
          <div
            role="tablist"
            aria-label="Matcher steps"
            className="flex overflow-x-auto border-b border-[var(--line)] bg-[var(--lighting-card)] p-3 md:flex-col md:border-b-0 md:border-r md:px-0 md:py-6"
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
                  className={`flex min-h-[44px] shrink-0 items-start gap-3 px-4 py-3 text-left transition-opacity md:w-full md:px-5 md:py-4 ${
                    isActive
                      ? "opacity-100"
                      : isReachable
                        ? "opacity-65 hover:opacity-100"
                        : "opacity-40"
                  }`}
                >
                  <span
                    className={`flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full border-[1.5px] font-[var(--font-mono)] text-[0.75rem] ${
                      isActive
                        ? "border-[var(--rose)] bg-[var(--rose)] text-[#FBF9F5]"
                        : "border-current text-[var(--lighting-ink)]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span>
                    <strong className="block text-[0.9rem] text-[var(--lighting-ink)]">{item.title}</strong>
                    <span className="block text-[0.78rem] text-[var(--lighting-ink-soft)]">{item.subtitle}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-[var(--lighting-bg)] p-5 sm:p-8">
            {activeStep === 1 && (
              <div>
                <p className="mb-2.5 block text-[0.78rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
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

                <p className="mb-2.5 block text-[0.78rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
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

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextFromStep1}
                    className="min-h-[44px] rounded-full bg-[var(--lighting-ink)] px-5 py-2.5 text-[0.86rem] font-semibold text-[var(--lighting-bg)]"
                  >
                    Next: skin type →
                  </button>
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div>
                <p className="mb-2.5 block text-[0.78rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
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

                <div className="mt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(1)}
                    className="min-h-[44px] bg-transparent px-2 text-[0.86rem] text-[var(--lighting-ink-soft)] underline underline-offset-4 hover:text-[var(--lighting-ink)]"
                  >
                    ← back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextFromStep2}
                    className="min-h-[44px] rounded-full bg-[var(--lighting-ink)] px-5 py-2.5 text-[0.86rem] font-semibold text-[var(--lighting-bg)]"
                  >
                    Next: what you use now →
                  </button>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div>
                <p className="mb-2.5 block text-[0.78rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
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
                    <p className="mb-2.5 block text-[0.78rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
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

                    <p className="mb-2.5 block text-[0.78rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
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
                      className="mb-2.5 block text-[0.78rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]"
                    >
                      Shade of that product
                    </label>
                    <select
                      id="currentShadeSelect"
                      disabled={!currentBrand}
                      value={currentShade}
                      onChange={(event) => onUpdateMatcher({ currentShade: event.target.value })}
                      className="mb-5 min-h-[44px] w-full rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-4 py-2.5 text-[0.88rem] text-[var(--lighting-ink)] disabled:opacity-50"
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

                <div className="mt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(2)}
                    className="min-h-[44px] bg-transparent px-2 text-[0.86rem] text-[var(--lighting-ink-soft)] underline underline-offset-4 hover:text-[var(--lighting-ink)]"
                  >
                    ← back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextFromStep3}
                    className="min-h-[44px] rounded-full bg-[var(--lighting-ink)] px-5 py-2.5 text-[0.86rem] font-semibold text-[var(--lighting-bg)]"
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
                    <p className="mb-2.5 block text-[0.78rem] uppercase tracking-[0.02em] text-[var(--lighting-ink-soft)]">
                      Matches for {tone} · {undertone}
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {BRANDS.map((brand) => (
                        <BrandMatchCard key={brand.key} brand={brand} row={matchedRow} />
                      ))}
                    </div>

                    {matchedSkin && (
                      <div className="mt-6 rounded bg-[var(--rose-soft)] px-4.5 py-4 text-[0.88rem] text-[var(--lighting-ink)]">
                        <strong>{matchedSkin.key} skin:</strong> reach for a {matchedSkin.finish.toLowerCase()}. Closest
                        reference: {matchedSkin.example}.
                      </div>
                    )}

                    {(currentBrand || currentProduct || currentShade) && (
                      <div className="mt-3 rounded bg-[var(--rose-soft)] px-4.5 py-4 text-[0.88rem] text-[var(--lighting-ink)]">
                        Currently wearing{" "}
                        <strong>
                          {currentBrand || "an unspecified brand"}
                          {currentProduct ? ` · ${currentProduct}` : ""}
                          {currentShade ? ` · ${currentShade}` : ""}
                        </strong>
                        .
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-[0.92rem] text-[var(--lighting-ink-soft)]">
                    No exact row found for that tone and undertone combination yet.
                  </p>
                )}

                <div className="mt-5 flex justify-start">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(3)}
                    className="min-h-[44px] bg-transparent px-2 text-[0.86rem] text-[var(--lighting-ink-soft)] underline underline-offset-4 hover:text-[var(--lighting-ink)]"
                  >
                    ← adjust what you use now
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
