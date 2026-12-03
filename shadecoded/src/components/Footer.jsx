import { NAV_ITEMS } from "../data/shadecodedData";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--lighting-card)] pb-9 pt-14">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="grid grid-cols-1 items-start gap-9 md:grid-cols-[1.2fr_0.75fr_1fr] md:gap-10">
          <div>
            <div className="mb-3 flex items-center gap-3 font-[var(--font-serif)] text-[1.5rem] font-bold">
              <span className="reference-dots" aria-hidden="true" />
              <span>Shadecoded</span>
            </div>
            <p className="m-0 max-w-[44ch] text-[0.86rem] leading-relaxed text-[var(--lighting-ink-soft)]">
              Cross-brand shade intelligence engine finding your closest foundation match across five leading formula
              houses, tuned to your skin type and natural lighting.
            </p>
          </div>

          <div>
            <p className="mb-3.5 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.035em] text-[var(--rose)]">
              Quick links
            </p>
            <ul className="m-0 grid list-none gap-2 p-0 text-[0.86rem]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-[32px] items-center text-[var(--lighting-ink-soft)] no-underline transition-colors hover:text-[var(--rose)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3.5 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.035em] text-[var(--rose)]">
              Contact developer
            </p>
            <div className="grid gap-2 text-[0.86rem]">
              <div>
                <strong className="block font-[var(--font-serif)] text-[1rem]">Bludylan Cyrus Pizarra</strong>
                <span className="text-[var(--lighting-ink-soft)]">Taguig City, Philippines</span>
              </div>
              <div className="grid gap-1 pt-1">
                <a
                  href="mailto:bludylanp@gmail.com"
                  className="font-semibold text-[var(--lighting-ink)] no-underline hover:text-[var(--rose)]"
                >
                  bludylanp@gmail.com
                </a>
                <a
                  href="mailto:bapizarra@student.apc.edu.ph"
                  className="text-[0.82rem] text-[var(--lighting-ink-soft)] no-underline hover:text-[var(--rose)]"
                >
                  bapizarra@student.apc.edu.ph
                </a>
                <a
                  href="tel:09933835265"
                  className="pt-0.5 font-semibold text-[var(--lighting-ink)] no-underline hover:text-[var(--rose)]"
                >
                  +63 993 383 5265
                </a>
              </div>

              <div className="flex flex-wrap gap-2 pt-2" aria-label="Social media links">
                <a
                  href="https://www.linkedin.com/in/bludylan-cyrus-pizarra-a48434378/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 py-1.5 text-[0.78rem] font-medium text-[var(--lighting-ink)] no-underline hover:border-[var(--rose)] hover:text-[var(--rose)]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/BluPizarra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 py-1.5 text-[0.78rem] font-medium text-[var(--lighting-ink)] no-underline hover:border-[var(--rose)] hover:text-[var(--rose)]"
                >
                  GitHub
                </a>
                <a
                  href="https://www.facebook.com/bludylannn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 py-1.5 text-[0.78rem] font-medium text-[var(--lighting-ink)] no-underline hover:border-[var(--rose)] hover:text-[var(--rose)]"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/blucyrvs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 py-1.5 text-[0.78rem] font-medium text-[var(--lighting-ink)] no-underline hover:border-[var(--rose)] hover:text-[var(--rose)]"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-[var(--line)] pt-6 text-[0.78rem] text-[var(--lighting-ink-soft)]">
          <p className="m-0">Formula and shade data are approximate cross-brand guides, not manufacturer specifications.</p>
          <p className="m-0 font-[var(--font-mono)] text-[var(--rose)]">Shadecoded · Taguig City, Philippines</p>
        </div>
      </div>
    </footer>
  );
}
