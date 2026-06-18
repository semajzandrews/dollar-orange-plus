"use client";

import { useEffect, useState } from "react";
import Mark from "./Mark";

const LINKS = [
  { href: "#aisles", label: "Aisles" },
  { href: "#value", label: "The Plus" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-paper/85 backdrop-blur-md border-b border-[var(--line)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 group" onClick={close}>
            <Mark className="h-8 w-8 text-[var(--blue)] transition-transform group-hover:rotate-[8deg]" />
            <span className="font-display text-[17px] font-black tracking-tight leading-none">
              $1 Orange
              <span className="text-[var(--ink-3)] font-bold"> (Plus)</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--blue)]"
              >
                {l.label}
              </a>
            ))}
            <a href="tel:+19736721100" className="btn-blue px-5 py-2.5 text-sm">
              Call the store
            </a>
          </div>

          {/* mobile: compact call icon + menu toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="tel:+19736721100"
              aria-label="Call $1 Orange"
              className="btn-blue tap grid place-items-center !rounded-full"
              style={{ width: 46, height: 46 }}
            >
              <PhoneIcon />
            </a>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="tap grid place-items-center rounded-full border border-[var(--line-2)] bg-[var(--paper-2)]"
              style={{ width: 46, height: 46 }}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-4 bg-[var(--ink)] transition-all ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 bottom-0 h-0.5 w-4 bg-[var(--ink)] transition-all ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* mobile sheet */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-[var(--ink)]/30 backdrop-blur-sm transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={close}
        />
        <div
          className={`absolute inset-x-3 top-[72px] rounded-2xl border border-[var(--line)] bg-[var(--paper-2)] p-2 shadow-xl transition-all ${
            open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold text-[var(--ink)] hover:bg-[var(--paper-3)]"
            >
              {l.label}
              <span className="text-[var(--blue)]">→</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2.2 2A16.5 16.5 0 014.5 5.7 2 2 0 016.5 3.5z"
        fill="currentColor"
      />
    </svg>
  );
}
