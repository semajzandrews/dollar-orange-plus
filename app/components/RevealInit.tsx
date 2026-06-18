"use client";

import { useEffect } from "react";

/* Arms the pure-CSS reveal only when the tab is actually visible, and force-
   reveals everything within 2.4s no matter what (covers backgrounded/preview
   tabs). Visibility never depends on JS running — see DESIGN_LESSONS 06-08. */
export default function RevealInit() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduce && document.visibilityState === "visible") {
      root.classList.add("reveal-armed");
    }
    const onVis = () => {
      if (document.visibilityState === "visible" && !reduce) {
        root.classList.add("reveal-armed");
      }
    };
    document.addEventListener("visibilitychange", onVis);

    const t = setTimeout(() => root.classList.add("reveal-done"), 2400);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      clearTimeout(t);
    };
  }, []);

  return null;
}
