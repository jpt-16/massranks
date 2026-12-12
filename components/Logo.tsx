/** The R/R mark: black disc, two serif R's split by a hairline slash. */
export function Logo({ size = 40, decorative = false }: { size?: number; decorative?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "R/R" })}
      focusable="false"
      className="logo"
    >
      <circle cx="50" cy="50" r="48.5" fill="#000" stroke="#fff" strokeWidth="3" />
      <g
        fill="#fff"
        fontFamily="'Newsreader Variable', Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="40"
      >
        <text x="21" y="46">R</text>
        <text x="50" y="77">R</text>
      </g>
      <path d="M30 74 L69 27 L70 28 Z" fill="#fff" />
    </svg>
  );
}
