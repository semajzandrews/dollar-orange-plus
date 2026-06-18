"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

/* Ticking $1: counts 0.01 -> 1.00 once, then settles. Visible-by-default:
   the resting state already shows 1.00 if JS never runs. */
function useTick() {
  const [v, setV] = useState(1);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    setV(0.01);
    const dur = 1100;
    const t0 = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      // easeOutCubic
      const e = 1 - Math.pow(1 - p, 3);
      setV(0.01 + e * 0.99);
      if (p < 1) raf = requestAnimationFrame(loop);
      else setV(1);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return v;
}

export default function Hero() {
  const v = useTick();
  const [dollars, cents] = v.toFixed(2).split(".");

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16">
      {/* soft blue wash + blueprint */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[var(--sky)] blur-[90px] opacity-70" />
        <div className="blueprint absolute inset-0 opacity-[0.5]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* bento hero grid */}
        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {/* main copy tile */}
          <Reveal className="md:col-span-7 rounded-3xl border border-[var(--line)] bg-[var(--paper-2)] p-6 sm:p-9">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper-3)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--ink-3)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--mint)]" />
              Open 7 days · Main Street, Orange NJ
            </span>

            <h1 className="mt-5 font-display text-[2.55rem] font-black leading-[0.98] tracking-tight sm:text-6xl">
              Everything starts
              <br />
              at a{" "}
              <span className="text-[var(--blue)]">dollar.</span>
            </h1>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--ink-2)] sm:text-base">
              $1 Orange (Plus) is the neighborhood discount store on Main Street.
              Household, snacks, party, beauty, phone and tech, toys and more, all
              priced to keep your money in your pocket. The{" "}
              <span className="font-semibold text-[var(--ink)]">Plus</span> is the
              aisles that go deeper.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#aisles" className="btn-blue px-6 py-3 text-sm">
                Browse the aisles
              </a>
              <a href="#visit" className="btn-ghost px-6 py-3 text-sm">
                Get directions
              </a>
            </div>
          </Reveal>

          {/* ticking price tile */}
          <Reveal
            d={0.08}
            className="md:col-span-5 relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[var(--ink)] p-6 text-[var(--paper)] sm:p-8"
          >
            <div className="blueprint absolute inset-0 opacity-[0.12]" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--paper)]/55">
                Starting price
              </p>
              <div className="mt-3 flex items-end gap-1 font-display font-black tracking-tighter tabular-nums">
                <span className="text-4xl text-[var(--blue)] sm:text-5xl">$</span>
                <span className="text-7xl leading-none sm:text-8xl">{dollars}</span>
                <span className="text-4xl text-[var(--paper)]/70 sm:text-5xl">
                  .{cents}
                </span>
              </div>
              <p className="mt-3 text-sm text-[var(--paper)]/70">
                One dollar gets you in the door. Thousands of items wait inside.
              </p>
            </div>

            <div className="relative mt-6 grid grid-cols-3 gap-2 text-center">
              {[
                ["1,000+", "items"],
                ["8", "aisles"],
                ["7", "days open"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3"
                >
                  <div className="font-display text-xl font-black text-[var(--paper)]">
                    {n}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[var(--paper)]/55">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* photo tile spanning full width */}
          <Reveal
            d={0.14}
            className="md:col-span-12 relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--paper-2)]"
          >
            <div className="grid items-center gap-0 sm:grid-cols-2">
              <div className="relative h-64 sm:h-80">
                <Image
                  src="/img/cart-cosmetics.jpg"
                  alt="A cart filled with affordable beauty and everyday goods at $1 Orange"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="p-6 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--blue)]">
                  Fill the cart
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-tight sm:text-3xl">
                  A whole cart for what one big-box item costs.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
                  Stock the cabinet, throw the party, grab the charger you forgot.
                  Real value, no membership, no markup, right on Main Street.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
