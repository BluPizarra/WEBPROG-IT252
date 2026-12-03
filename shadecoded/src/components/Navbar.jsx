import { useEffect, useState } from "react";

export default function Navbar({ isDark, onToggleDark, onOpenScan, scanTriggerRef, navItems }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--lighting-bg)_90%,transparent)] backdrop-blur-[12px]">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-3.5 sm:px-7"
      >
        <a
          href="#home"
          aria-label="Shadecoded home"
          className="inline-flex min-h-[44px] items-center gap-3 font-[var(--font-serif)] text-[1.3rem] font-bold text-[var(--lighting-ink)] no-underline transition-colors hover:text-[var(--rose)]"
        >
          <span className="reference-dots" aria-hidden="true" />
          <span>Shadecoded</span>
        </a>

        <ul className="m-0 hidden list-none items-center gap-6 p-0 text-[0.92rem] font-medium lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="inline-flex min-h-[44px] items-center text-[var(--lighting-ink-soft)] no-underline transition-colors hover:text-[var(--lighting-ink)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleDark}
            aria-pressed={isDark}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-3 py-2 text-[0.8rem] font-semibold text-[var(--lighting-ink)] transition-colors hover:border-[var(--rose)] sm:px-3.5"
          >
            <span aria-hidden="true" className="text-[0.95rem] leading-none">
              {isDark ? "☀" : "☾"}
            </span>
            <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
          </button>

          <button
            ref={scanTriggerRef}
            type="button"
            onClick={onOpenScan}
            className="hidden min-h-[44px] items-center gap-2 rounded-full bg-[var(--rose)] px-4 py-2 text-[0.85rem] font-semibold text-[#FBF9F5] shadow-sm transition-colors hover:bg-[var(--rose-hover)] sm:inline-flex"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-none stroke-current"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <span>Scan my skin</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-3 text-[0.8rem] font-semibold text-[var(--lighting-ink)] lg:hidden"
          >
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="block h-0.5 w-4 bg-[var(--lighting-ink)]" />
              <span className="block h-0.5 w-4 bg-[var(--lighting-ink)]" />
              <span className="block h-0.5 w-4 bg-[var(--lighting-ink)]" />
            </span>
            <span className="text-[0.78rem]">Menu</span>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="flex flex-col border-t border-[var(--line)] bg-[var(--lighting-bg)] lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              className="flex min-h-[44px] items-center border-b border-[var(--line)] px-6 py-3 text-[0.95rem] text-[var(--lighting-ink)] no-underline hover:bg-[var(--lighting-card)]"
            >
              {item.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 px-6 py-4">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenScan();
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[var(--rose)] px-4 py-2.5 text-[0.88rem] font-semibold text-[#FBF9F5]"
            >
              Scan my skin
            </button>
            <button
              type="button"
              onClick={onToggleDark}
              aria-pressed={isDark}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--lighting-card)] px-4 py-2.5 text-[0.85rem] font-semibold text-[var(--lighting-ink)]"
            >
              <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
              <span>{isDark ? "Switch to light mode" : "Switch to dark mode"}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
