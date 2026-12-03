import { FAQ_ITEMS } from "../data/shadecodedData";

export default function FaqSection() {
  return (
    <section id="faq" className="dotfield border-b border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[860px] px-4 sm:px-7">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
            Quick answers
          </span>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-bold">
            Before you buy, know your match.
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] leading-relaxed text-[var(--lighting-ink-soft)]">
            Shade matching is a reference point, not a promise. Here is how to get the most useful result.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--lighting-bg)] shadow-[var(--shadow-card)]">
          {FAQ_ITEMS.map((item, index) => (
            <details
              key={item.id}
              open={index === 0}
              className="group border-b border-[var(--line)] last:border-b-0"
            >
              <summary className="flex min-h-[56px] list-none items-center justify-between gap-4 px-5 py-4 font-[var(--font-serif)] text-[1.06rem] font-semibold hover:bg-[var(--lighting-card)]/60">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="font-[var(--font-mono)] text-[1.15rem] text-[var(--rose)] group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden font-[var(--font-mono)] text-[1.15rem] text-[var(--rose)] group-open:inline"
                >
                  −
                </span>
              </summary>
              <p className="m-0 max-w-[72ch] px-5 pb-5 text-[0.92rem] leading-relaxed text-[var(--lighting-ink-soft)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
