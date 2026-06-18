import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--line)] bg-[var(--paper-2)]">
      {/* value strip */}
      <div className="overflow-hidden border-b border-[var(--line)] bg-[var(--blue)] py-3 text-[var(--paper)]">
        <div className="flex animate-[slide_28s_linear_infinite] whitespace-nowrap will-change-transform">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex shrink-0">
              {[
                "Everything starts at $1",
                "Household",
                "Snacks & Candy",
                "Party",
                "Beauty",
                "Phone & Tech",
                "Toys",
                "Cleaning",
                "Gifts",
                "Open 7 days",
              ].map((t, i) => (
                <span
                  key={`${k}-${i}`}
                  className="mx-5 font-display text-sm font-bold uppercase tracking-wide"
                >
                  {t}
                  <span className="ml-5 opacity-50">/</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <div className="flex items-center gap-2.5">
              <Mark className="h-8 w-8 text-[var(--blue)]" />
              <span className="font-display text-lg font-black tracking-tight">
                $1 Orange <span className="text-[var(--ink-3)] font-bold">(Plus)</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ink-2)]">
              The neighborhood discount store on Main Street, City of Orange. Honest
              prices, everyday essentials, open 7 days.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-semibold text-[var(--ink)]">Visit</p>
              <p className="mt-2 leading-relaxed text-[var(--ink-2)]">
                356 Main St
                <br />
                City of Orange, NJ 07050
              </p>
              <a
                href="tel:+19736721100"
                className="mt-2 inline-block font-semibold text-[var(--blue)]"
              >
                (973) 672-1100
              </a>
            </div>
            <div>
              <p className="font-semibold text-[var(--ink)]">Hours</p>
              <p className="mt-2 leading-relaxed text-[var(--ink-2)]">
                Mon – Sat · 9 AM – 9 PM
                <br />
                Sunday · 10 AM – 8 PM
              </p>
              <a href="#aisles" className="mt-2 inline-block font-semibold text-[var(--blue)]">
                Browse aisles
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--line)] pt-6 text-xs text-[var(--ink-3)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} $1 Orange (Plus) · Orange, NJ</p>
          <p>
            Built by{" "}
            <a
              href="https://bysemaj.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--ink-2)] underline-offset-2 transition hover:text-[var(--blue)] hover:underline"
            >
              bysemaj.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
