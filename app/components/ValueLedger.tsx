"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const STOPS = [
  { price: "$1", label: "The floor", note: "Where every aisle begins." },
  { price: "$2", label: "Everyday", note: "Cables, snacks, the small extras." },
  { price: "$5", label: "Bundles", note: "Multi-packs and bigger basics." },
  { price: "Plus", label: "The Plus aisles", note: "Bedding, appliances, the deeper stock." },
];

export default function ValueLedger() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0); // 0..1 fill

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setP(1);
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // progress as the section travels through the middle band of the viewport
        const start = vh * 0.85;
        const end = vh * 0.25;
        const raw = (start - r.top) / (start - end);
        setP(Math.max(0, Math.min(1, raw)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="value" className="relative overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-[-20%] left-[-10%] h-[460px] w-[460px] rounded-full bg-[var(--sky)] opacity-60 blur-[100px]" />
      </div>

      <div ref={ref} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--blue)]">
            What the (Plus) means
          </p>
          <h2 className="mt-2 font-display text-3xl font-black leading-tight tracking-tight sm:text-5xl">
            We start at a dollar.
            <br className="hidden sm:block" /> Then we keep going.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-2)]">
            Most dollar stores stop at the bin. The Plus is the back of the store,
            the bigger items and bundles that still come in honest. Scroll the index
            and watch the value climb.
          </p>
        </div>

        {/* the index rail */}
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--paper-2)] p-5 sm:p-8">
          {/* progress track */}
          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[var(--paper-3)]">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[var(--blue)] transition-[width] duration-150 ease-out"
              style={{ width: `${8 + p * 92}%` }}
            />
          </div>

          {/* stops */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STOPS.map((s, i) => {
              const active = p >= i / STOPS.length;
              return (
                <Reveal
                  key={s.price}
                  d={i * 0.06}
                  className="flex flex-col"
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`font-display text-3xl font-black tracking-tight transition-colors sm:text-4xl ${
                        active ? "text-[var(--blue)]" : "text-[var(--ink-3)]/40"
                      }`}
                    >
                      {s.price}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        active ? "bg-[var(--mint)]" : "bg-[var(--paper-3)]"
                      }`}
                    />
                  </div>
                  <span className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {s.label}
                  </span>
                  <span className="mt-0.5 text-[13px] leading-snug text-[var(--ink-2)]">
                    {s.note}
                  </span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
