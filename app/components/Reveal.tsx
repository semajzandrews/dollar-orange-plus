import type { ReactNode, CSSProperties } from "react";

/* Dumb wrapper: visible by default, motion is additive only (no hooks, can't
   throw and strand content). `d` = stagger delay in seconds. */
export default function Reveal({
  children,
  d = 0,
  as: Tag = "div",
  className = "",
  style,
}: {
  children: ReactNode;
  d?: number;
  as?: "div" | "span" | "li" | "section";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Tag
      className={`reveal ${className}`}
      style={{ ...style, ["--d" as string]: `${d}s` }}
    >
      {children}
    </Tag>
  );
}
