import s from "./GridDrawing.module.css";

// A construction diagram in the language of the Plexia mark: guides, two circles,
// a 45° diagonal and dimension callouts. Geometry, not a picture of the logo.
export default function GridDrawing({ className = "", labels = true, title = "Construction grid behind the Plexia mark" }) {
  const v = [80, 160, 240, 320, 400];
  const h = [80, 160, 240, 320, 400];
  return (
    <svg viewBox="0 0 480 480" className={`${s.svg} ${className}`} role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : "true"} data-kind="diagram">
      <g className={s.guide}>
        {v.map((x) => <line key={`v${x}`} x1={x} y1="24" x2={x} y2="456" />)}
        {h.map((y) => <line key={`h${y}`} x1="24" y1={y} x2="456" y2={y} />)}
      </g>
      <g className={s.construct}>
        <circle cx="240" cy="200" r="120" />
        <circle cx="240" cy="200" r="40" />
        <circle cx="160" cy="360" r="40" />
        <line x1="80" y1="440" x2="400" y2="120" />
        <line x1="120" y1="80" x2="360" y2="320" />
      </g>
      <g className={s.mark}>
        <path d="M120 400 V160 a40 40 0 0 1 40 -40 H240 a80 80 0 0 1 0 160 H160" />
      </g>
      {labels && (
        <g className={s.callout}>
          <line x1="120" y1="452" x2="200" y2="452" />
          <line x1="120" y1="446" x2="120" y2="458" />
          <line x1="200" y1="446" x2="200" y2="458" />
          <text x="160" y="444" textAnchor="middle">1 unit</text>
          <line x1="240" y1="200" x2="325" y2="115" />
          <text x="332" y="108">r 1.5</text>
          <text x="404" y="112">45°</text>
        </g>
      )}
    </svg>
  );
}
