export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--lighting-card)] pb-9 pt-14">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="grid grid-cols-1 items-start gap-9 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
          <div>
            <p className="mb-3 font-[var(--font-serif)] text-[1.55rem] font-semibold">Shadecoded</p>
            <p className="m-0 max-w-[42ch] text-[0.86rem] leading-relaxed text-[var(--lighting-ink-soft)]">
              A shade-matching reference tool for finding your best fit across formulas, finishes, and lighting.
            </p>
          </div>

          <div>
            <p className="mb-4 font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.035em] text-[var(--rose)]">
              Contact
            </p>
            <dl className="m-0 grid gap-2.5 text-[0.86rem]">
              <div className="grid grid-cols-[82px_1fr] gap-3">
                <dt className="text-[var(--lighting-ink-soft)]">Name</dt>
                <dd className="m-0">Bludylan Cyrus Pizarra</dd>
              </div>
              <div className="grid grid-cols-[82px_1fr] gap-3">
                <dt className="text-[var(--lighting-ink-soft)]">Contact</dt>
                <dd className="m-0">
                  <a href="tel:09933835265" className="text-inherit no-underline hover:text-[var(--rose)]">
                    09933835265
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[82px_1fr] gap-3">
                <dt className="text-[var(--lighting-ink-soft)]">Location</dt>
                <dd className="m-0">Taguig City, Philippines</dd>
              </div>
            </dl>
          </div>
        </div>

        <div
          aria-label="Social media links"
          className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-5 text-[0.82rem]"
        >
          <span className="font-[var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.035em] text-[var(--rose)]">
            Socials
          </span>
          <a
            href="https://www.facebook.com/bludylannn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[var(--line)] text-[var(--lighting-ink)] transition-colors hover:border-[var(--rose)] hover:text-[var(--rose)]"
          >
            <svg className="h-[17px] w-[17px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 8h3V4h-3c-3.3 0-5 1.9-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9c0-.7.3-1 1-1Z" />
            </svg>
            <span className="sr-only">Facebook</span>
          </a>
          <a
            href="https://www.instagram.com/blucyrvs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[var(--line)] text-[var(--lighting-ink)] transition-colors hover:border-[var(--rose)] hover:text-[var(--rose)]"
          >
            <svg
              className="h-[17px] w-[17px] fill-none stroke-current"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span className="sr-only">Instagram</span>
          </a>
          <a
            href="https://www.linkedin.com/in/bludylan-cyrus-pizarra-a48434378/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[var(--line)] text-[var(--lighting-ink)] transition-colors hover:border-[var(--rose)] hover:text-[var(--rose)]"
          >
            <svg className="h-[17px] w-[17px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8H1V23H5V8ZM3 1C1.9 1 1 1.9 1 3s.9 2 2 2 2-.9 2-2-.9-2-2-2ZM8 8v15h4v-7.4c0-2 0-4.1 2.5-4.1S17 13.7 17 15.5V23h4v-8.3c0-4.1-.9-7.1-5.7-7.1-2.3 0-3.8 1.3-4.4 2.5h-.1V8H8Z" />
            </svg>
            <span className="sr-only">LinkedIn</span>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-[var(--line)] pt-6 text-[0.78rem] text-[var(--lighting-ink-soft)]">
          <p className="m-0">Formula and shade data are approximate cross-brand guides, not manufacturer specifications.</p>
          <p className="m-0 font-[var(--font-mono)] text-[var(--rose)]">Made in Taguig City, Philippines</p>
        </div>
      </div>
    </footer>
  );
}
