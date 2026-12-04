import { Link } from "react-router";
import { ProjectCover } from "./ProjectMedia.jsx";
import s from "./WorkCard.module.css";

// A project card. On a fine pointer a "View project" pill follows the cursor over the image.
export default function WorkCard({ project, index, priority = false }) {
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <article className={s.card} data-reveal="zoom" style={{ "--i": index % 2 }}>
      <Link to={`/work/${project.slug}`} className={s.link} prefetch="intent" viewTransition>
        <div className={s.media} onPointerMove={onMove}>
          <ProjectCover project={project} priority={priority} />
          <span className={s.cursor} aria-hidden="true">View project</span>
        </div>
        <div className={s.meta}>
          <div className={s.titleRow}>
            <h3 className={s.client}>{project.name}</h3>
            <span className={s.kind}>{project.kind}</span>
          </div>
          <p className={s.summary}>{project.summary}</p>
          <ul className={s.tags} aria-label="Services">
            {project.services.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </Link>
    </article>
  );
}
