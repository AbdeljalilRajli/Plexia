import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import Split from "../components/Split.jsx";
import WorkCard from "../components/WorkCard.jsx";
import { projects } from "../content/projects.js";
import { pageMeta, site } from "../content/site.js";
import s from "./work.module.css";

export const meta = () =>
  pageMeta({
    title: "Work",
    path: "/work",
    description: "Brand identities, websites and digital products by Plexia’s designer, Abdeljalil Rajli.",
  });

const filters = [
  { label: "All" },
  { label: "Product", match: ["Product design", "Web app", "UX design"] },
  { label: "Web", match: ["Web design", "Front-end development"] },
  { label: "Brand", match: ["Brand identity", "Logo design", "Guidelines"] },
  { label: "Print", match: ["Packaging", "Stationery"] },
];
const matches = (p, f) => !f.match || p.services.some((x) => f.match.includes(x));

export default function Work() {
  const [filter, setFilter] = useState(filters[0]);
  const [view, setView] = useState("grid");
  const shown = projects.filter((p) => matches(p, filter));

  return (
    <>
      <section className={s.hero} aria-labelledby="work-title">
        <div className={`container ${s.heroGrid}`}>
          <Split as="h1" id="work-title" className={s.title} text="Selected work" />
          <p className={`lead muted ${s.lead}`} data-reveal style={{ "--i": 2 }}>Two products built end to end, and five brand identities.</p>
        </div>
      </section>

      <section className={s.list} aria-label="Projects">
        <div className="container">
          <div className={s.bar} data-reveal>
            <div className={s.filters} role="group" aria-label="Filter by discipline">
              {filters.map((f) => (
                <button key={f.label} type="button" className={s.chip} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f.label}
                  <span className={s.chipCount}>{projects.filter((p) => matches(p, f)).length}</span>
                </button>
              ))}
            </div>
            <div className={s.views} role="group" aria-label="Layout">
              <button type="button" className={s.chip} aria-pressed={view === "grid"} onClick={() => setView("grid")}>Grid</button>
              <button type="button" className={s.chip} aria-pressed={view === "list"} onClick={() => setView("list")}>List</button>
            </div>
          </div>

          <p className="visually-hidden" aria-live="polite">{shown.length} projects shown</p>

          {view === "grid" ? (
            <div className={s.grid} key={filter.label}>
              {shown.map((p, i) => <WorkCard key={p.slug} project={p} index={i} priority={i < 2} />)}
            </div>
          ) : (
            <ol className={s.index} key={filter.label}>
              {shown.map((p, i) => (
                <li key={p.slug} data-reveal style={{ "--i": i }}>
                  <Link to={`/work/${p.slug}`} className={s.row} prefetch="intent" viewTransition>
                    <span className={s.rowNo}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={s.rowName}>{p.name}</span>
                    <span className={s.rowKind}>{p.kind}</span>
                    <span className={s.rowServices}>{p.services.join(", ")}</span>
                    <ArrowUpRight size={22} aria-hidden="true" className={s.rowIcon} />
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <section className={`section-s rule-top ${s.more}`} aria-labelledby="more-title">
        <div className={`container ${s.moreGrid}`}>
          <h2 id="more-title" className={s.moreTitle} data-reveal>More boards and studies on Behance.</h2>
          <a href={site.links.behanceProfile} className="btn-quiet" rel="noopener" data-reveal style={{ "--i": 1 }}>
            Open Behance <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
