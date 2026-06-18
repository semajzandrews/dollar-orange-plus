import Reveal from "./Reveal";

const HOURS = [
  ["Mon – Fri", "9 AM – 9 PM"],
  ["Saturday", "9 AM – 9 PM"],
  ["Sunday", "10 AM – 8 PM"],
];

const ADDRESS = "356 Main St, City of Orange, NJ 07050";
const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(
  "356 Main St, City of Orange, NJ 07050"
)}&z=16&output=embed`;

export default function Visit() {
  return (
    <section id="visit" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {/* info tile */}
          <Reveal className="md:col-span-5 rounded-3xl border border-[var(--line)] bg-[var(--ink)] p-6 text-[var(--paper)] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--blue)]">
              Find us on Main Street
            </p>
            <h2 className="mt-2 font-display text-3xl font-black leading-tight tracking-tight">
              Stop in.
            </h2>

            <div className="mt-6 space-y-1">
              <p className="text-sm uppercase tracking-wider text-[var(--paper)]/50">
                Address
              </p>
              <p className="text-lg font-semibold leading-snug">{ADDRESS}</p>
            </div>

            <div className="mt-6 space-y-1">
              <p className="text-sm uppercase tracking-wider text-[var(--paper)]/50">
                Phone
              </p>
              <a
                href="tel:+19736721100"
                className="text-lg font-semibold text-[var(--paper)] hover:text-[var(--blue)]"
              >
                (973) 672-1100
              </a>
            </div>

            <div className="mt-6">
              <p className="text-sm uppercase tracking-wider text-[var(--paper)]/50">
                Hours
              </p>
              <ul className="mt-2 divide-y divide-white/10">
                {HOURS.map(([d, h]) => (
                  <li
                    key={d}
                    className="flex items-center justify-between py-2 text-[15px]"
                  >
                    <span className="text-[var(--paper)]/80">{d}</span>
                    <span className="font-semibold tabular-nums">{h}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[11px] leading-snug text-[var(--paper)]/40">
                Open 7 days. Call ahead to confirm holiday hours.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="tel:+19736721100" className="btn-blue px-5 py-2.5 text-sm">
                Call the store
              </a>
              <a
                href="https://maps.google.com/?q=356+Main+St+City+of+Orange+NJ+07050"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-[var(--paper)] transition hover:border-[var(--blue)]"
              >
                Directions
              </a>
            </div>
          </Reveal>

          {/* map tile */}
          <Reveal
            d={0.08}
            className="md:col-span-7 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--paper-2)]"
          >
            <iframe
              title="Map to $1 Orange (Plus), 356 Main St, City of Orange NJ"
              src={MAP_SRC}
              className="h-[320px] w-full md:h-full"
              style={{ border: 0, filter: "grayscale(0.2) contrast(1.05)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
