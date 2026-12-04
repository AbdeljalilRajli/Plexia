import s from "./Marquee.module.css";

// An endless band of words. The second copy is hidden from assistive tech,
// it pauses on hover, and it stands still under reduced motion.
export default function Marquee({ items, size = "m", speed = 40, reverse = false, className = "" }) {
  const row = (hidden) => (
    <ul className={s.row} aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <li key={i}>
          <span>{it}</span>
          <img src="/plexia-favicon.png" alt="" width="64" height="64" className={s.mark} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`${s.marquee} ${s[size]} ${reverse ? s.reverse : ""} ${className}`} style={{ "--speed": `${speed}s` }}>
      <div className={s.track}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
