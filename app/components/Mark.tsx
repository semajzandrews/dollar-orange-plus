/* Custom per-brand mark: a coin/index glyph. A ring (the dollar coin) with a
   clean $ and a tiny rising index tick — "value, measured." Not a library icon. */
export default function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
      {/* rising index ticks inside the coin */}
      <path
        d="M11 26 L16 22 L21 24 L29 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
      {/* dollar glyph */}
      <text
        x="20"
        y="25.5"
        textAnchor="middle"
        fontFamily="var(--font-display), sans-serif"
        fontWeight="900"
        fontSize="17"
        fill="currentColor"
      >
        $
      </text>
    </svg>
  );
}
