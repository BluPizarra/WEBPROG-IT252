import { useState } from "react";
import { STYLES } from "../data/shadecodedData";

function RoutineStepButton({ stepNumber, name, isActive, isLast, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isActive}
      className={`relative min-h-[116px] flex-[0_0_150px] border border-[var(--line)] bg-[var(--lighting-card)] px-3 py-5 text-center transition-opacity ${
        !isLast ? "border-r-0" : ""
      } ${isActive ? "opacity-100" : "opacity-40"}`}
    >
      <span
        className={`mx-auto mb-3 flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-[var(--rose)] font-[var(--font-mono)] text-[0.72rem] ${
          isActive
            ? "bg-[var(--rose)] text-[#FBF9F5]"
            : "bg-transparent text-[var(--rose)]"
        }`}
      >
        {stepNumber}
      </span>
      <span className="block font-[var(--font-sans)] text-[0.88rem] font-semibold text-[var(--lighting-ink)]">
        {name}
      </span>
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] text-[0.7rem] text-[var(--rose)]"
        >
          →
        </span>
      )}
    </button>
  );
}

export default function RoutineBuilder() {
  const [currentStyleKey, setCurrentStyleKey] = useState(STYLES[0].key);
  const [disabledSteps, setDisabledSteps] = useState({});

  const currentStyle = STYLES.find((s) => s.key === currentStyleKey) || STYLES[0];

  const handleStyleSelect = (styleKey) => {
    setCurrentStyleKey(styleKey);
    setDisabledSteps({});
  };

  const toggleStep = (stepName) => {
    setDisabledSteps((prev) => ({
      ...prev,
      [stepName]: !prev[stepName],
    }));
  };

  const activeSteps = currentStyle.steps.filter((stepName) => !disabledSteps[stepName]);

  return (
    <section id="routine" className="dotfield border-t border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-10 max-w-[640px]">
          <p className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.035em] text-[var(--rose)]">
            Step 03: Build the routine
          </p>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-semibold">
            Pick a look, get the product order.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Choose a makeup style and the routine below reorders to match it. Tap any step to drop it from your stack.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2.5">
          {STYLES.map((style) => {
            const isSelected = style.key === currentStyle.key;
            return (
              <button
                key={style.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleStyleSelect(style.key)}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-[0.86rem] transition-colors ${
                  isSelected
                    ? "border-[var(--lighting-ink)] bg-[var(--lighting-ink)] text-[var(--lighting-bg)]"
                    : "border-[var(--line)] bg-[var(--lighting-bg)] text-[var(--lighting-ink)] hover:border-[var(--rose)]"
                }`}
              >
                {style.label}
              </button>
            );
          })}
        </div>

        <div className="mt-1.5 flex overflow-x-auto pb-2" role="group" aria-label={`${currentStyle.label} routine steps`}>
          {currentStyle.steps.map((stepName, index) => (
            <RoutineStepButton
              key={`${currentStyle.key}-${stepName}`}
              stepNumber={index + 1}
              name={stepName}
              isActive={!disabledSteps[stepName]}
              isLast={index === currentStyle.steps.length - 1}
              onToggle={() => toggleStep(stepName)}
            />
          ))}
        </div>

        <p className="mt-5 text-[0.86rem] text-[var(--lighting-ink-soft)]">
          {activeSteps.length > 0
            ? `${currentStyle.label} stack: ${activeSteps.join(" → ")}`
            : "All steps removed. Tap any step above to add it back to your stack."}
        </p>
      </div>
    </section>
  );
}
