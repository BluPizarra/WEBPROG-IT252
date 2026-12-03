import { FAQ_ITEMS } from "../data/shadecodedData";

export default function FaqSection() {
  return (
    <section id="faq" className="border-t border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-10 max-w-[640px]">
          <p className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.035em] text-[var(--rose)]">
            Quick answers
          </p>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-semibold">
            Before you buy, know your match.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Shade matching is a reference point, not a promise. Here is how to get the most useful result.
          </p>
        </div>

        <div className="grid max-w-[860px] gap-2.5">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.id}
              className="group overflow-hidden rounded border border-[var(--line)] bg-[var(--lighting-card)]"
            >
              <summary className="flex min-h-[52px] list-none items-center justify-between gap-4 px-5 py-4 text-[0.95rem] font-semibold">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="font-[var(--font-mono)] text-[1.1rem] text-[var(--rose)] group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden font-[var(--font-mono)] text-[1.1rem] text-[var(--rose)] group-open:inline"
                >
                  −
                </span>
              </summary>
              <p className="m-0 max-w-[72ch] px-5 pb-5 text-[0.9rem] leading-relaxed text-[var(--lighting-ink-soft)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
