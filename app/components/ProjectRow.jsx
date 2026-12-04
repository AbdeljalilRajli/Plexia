import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { ProjectCover } from "./ProjectMedia.jsx";
import s from "./ProjectRow.module.css";

// A featured project as a structured row: the cover whole on one side, the facts on the other.
// Rows alternate sides down the page.
export default function ProjectRow({ project: p, index }) {
  const flip = index % 2 === 1;
  return (
    <article className={`${s.row} ${flip ? s.flip : ""}`} aria-labelledby={`row-${p.slug}`}>
      <Link to={`/work/${p.slug}`} className={`${s.media} drift`} style={{ "--drift": "28px" }} prefetch="intent" viewTransition tabIndex={-1} aria-hidden="true" data-reveal="clip">
        <ProjectCover project={p} />
      </Link>
      <div className={s.body}>
        <span className={s.no} data-reveal>{String(index + 1).padStart(2, "0")}</span>
        <h3 id={`row-${p.slug}`} className={s.name} data-reveal>
          <Link to={`/work/${p.slug}`} prefetch="intent" viewTransition>{p.name}</Link>
        </h3>
        <p className={s.summary} data-reveal style={{ "--i": 1 }}>{p.summary}</p>
        <dl className={s.facts} data-reveal style={{ "--i": 2 }}>
          <div><dt>Type</dt><dd>{p.kind}</dd></div>
          <div><dt>Services</dt><dd>{p.services.join(", ")}</dd></div>
        </dl>
        <Link to={`/work/${p.slug}`} className={s.more} prefetch="intent" viewTransition data-reveal style={{ "--i": 3 }}>
          View case study <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
