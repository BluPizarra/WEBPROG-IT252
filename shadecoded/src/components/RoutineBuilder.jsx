import { useState } from "react";
import { STYLES } from "../data/shadecodedData";

function RoutineStepPill({ stepNumber, name, isActive, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isActive}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 py-2 text-[0.84rem] font-semibold transition-all ${
        isActive
          ? "border-[var(--rose)] bg-[var(--rose)] text-[#FBF9F5] shadow-xs hover:bg-[var(--rose-hover)]"
          : "border-[var(--line)] bg-[var(--lighting-card)] text-[var(--lighting-ink-soft)] opacity-75 hover:border-[var(--rose)] hover:opacity-100"
      }`}
    >
      <span
        className={`flex h-6 w-6 flex-none items-center justify-center rounded-full font-[var(--font-mono)] text-[0.72rem] font-semibold ${
          isActive
            ? "bg-white text-[#984B40]"
            : "bg-[var(--line)] text-[var(--lighting-ink)]"
        }`}
      >
        {stepNumber}
      </span>
      <span>{name}</span>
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
    <section id="routine" className="border-b border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-8 max-w-[680px]">
          <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
            Step 03: Build the routine
          </span>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-bold">
            Pick a look, get the product order.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Choose a makeup style and the routine below reorders to match it. Tap any step to toggle or drop it from
            your stack.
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
                className={`min-h-[44px] rounded-full border px-4.5 py-2 text-[0.86rem] font-medium transition-all ${
                  isSelected
                    ? "border-[var(--lighting-ink)] bg-[var(--lighting-ink)] text-[var(--lighting-bg)] shadow-sm"
                    : "border-[var(--line)] bg-[var(--lighting-bg)] text-[var(--lighting-ink)] hover:-translate-y-0.5 hover:border-[var(--rose)] hover:text-[var(--rose)]"
                }`}
              >
                {style.label}
              </button>
            );
          })}
        </div>

        <div
          className="mb-6 flex flex-wrap gap-2.5"
          role="group"
          aria-label={`${currentStyle.label} routine steps`}
        >
          {currentStyle.steps.map((stepName, index) => (
            <RoutineStepPill
              key={`${currentStyle.key}-${stepName}`}
              stepNumber={index + 1}
              name={stepName}
              isActive={!disabledSteps[stepName]}
              onToggle={() => toggleStep(stepName)}
            />
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--lighting-card)] p-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="mt-0.5 h-5 w-5 flex-none fill-none stroke-[var(--rose)]"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
          <p className="m-0 text-[0.88rem] font-medium leading-relaxed text-[var(--lighting-ink)]">
            {activeSteps.length > 0
              ? `${currentStyle.label} stack (${activeSteps.length} steps): ${activeSteps.join(" → ")}`
              : "Tap a step above to add it back to your routine stack."}
          </p>
        </div>
      </div>
    </section>
  );
}
