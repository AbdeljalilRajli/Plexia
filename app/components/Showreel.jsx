import { Link } from "react-router";
import { Shot } from "./ProjectMedia.jsx";
import s from "./Showreel.module.css";

// Every project's cover, whole, in one slow moving line. All covers share a height
// and keep their own width, so none is cropped. It pauses on hover and focus;
// with reduced motion it becomes a row you scroll by hand.
export default function Showreel({ projects }) {
  const row = (hidden) => (
    <ul className={s.row} aria-hidden={hidden || undefined}>
      {projects.map((p, i) => (
        <li key={p.slug} style={{ "--ratio": p.cover.w / p.cover.h }}>
          <Link to={`/work/${p.slug}`} className={s.item} prefetch="intent" viewTransition tabIndex={hidden ? -1 : undefined}>
            <Shot image={p.cover} tone={p.tone} priority={!hidden && i < 3} />
            <span className={s.caption}>
              <span className={s.name}>{p.name}</span>
              <span className={s.kind}>{p.kind}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={s.reel} aria-label="All projects">
      <div className={s.track}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
