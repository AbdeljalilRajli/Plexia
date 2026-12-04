import { Link, useParams } from "react-router";
import { ArrowUpRight } from "lucide-react";
import Split from "../components/Split.jsx";
import ScrollText from "../components/ScrollText.jsx";
import { PaletteBoard, ProjectCover, Shot } from "../components/ProjectMedia.jsx";
import NotFound from "./not-found.jsx";
import { creditNote, nextProject, projectBySlug } from "../content/projects.js";
import { pageMeta } from "../content/site.js";
import s from "./case.module.css";

export const meta = ({ params }) => {
  const p = projectBySlug(params.slug);
  if (!p) return pageMeta({ title: "Page not found", path: `/work/${params.slug}` });
  return pageMeta({ title: `${p.name} case study`, path: `/work/${p.slug}`, description: p.summary });
};

// Boards run full, half, half, full, half, half… so the gallery has a steady rhythm.
const span = (i) => (i % 3 === 0 ? s.full : s.half);

export default function Case() {
  const { slug } = useParams();
  const p = projectBySlug(slug);
  if (!p) return <NotFound />;
  const next = nextProject(p.slug);

  return (
    <>
      <section className={s.hero} aria-labelledby="case-title">
        <div className="container">
          <p className={s.crumb} data-reveal="fade">
            <Link to="/work">Work</Link>
            <span aria-hidden="true">/</span>
            <span>{p.name}</span>
          </p>
          <Split as="h1" id="case-title" className={s.title} text={p.title} />
          <dl className={s.facts} data-reveal style={{ "--i": 3 }}>
            <div><dt>Project</dt><dd>{p.name}</dd></div>
            <div><dt>Type</dt><dd>{p.kind}</dd></div>
            <div><dt>Services</dt><dd>{p.services.join(", ")}</dd></div>
            <div><dt>Tools</dt><dd>{p.tools.join(", ")}</dd></div>
            <div><dt>Design</dt><dd>{p.credits}</dd></div>
          </dl>
        </div>
      </section>

      <div className={`container ${s.keyWrap}`}>
        <div className="grow"><div data-reveal="zoom"><ProjectCover project={p} priority /></div></div>
        <a href={p.source.href} className={s.visit} rel="noopener">
          {p.source.label} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>

      <section className="section" aria-labelledby="overview-title">
        <div className={`container ${s.overview}`}>
          <h2 id="overview-title" className={s.label} data-reveal>Overview</h2>
          <ScrollText className={s.overviewText} text={p.overview} />
        </div>
      </section>

      <section className="section-s rule-top" aria-label="Challenge and approach">
        <div className={`container ${s.story}`}>
          <div className={s.storyBlock} data-reveal>
            <span className={s.storyNo}>01</span>
            <h2 className={s.storyHead}>The challenge</h2>
            <p>{p.challenge}</p>
          </div>
          <div className={s.storyBlock} data-reveal style={{ "--i": 1 }}>
            <span className={s.storyNo}>02</span>
            <h2 className={s.storyHead}>The approach</h2>
            <p>{p.approach}</p>
          </div>
        </div>
      </section>

      {p.gallery.length > 0 && (
        <section className="section" aria-labelledby="gallery-title">
          <div className="container">
            <div className={s.galleryHead}>
              <Split id="gallery-title" className={s.sectionTitle} text="The work" />
              <p className={s.count} data-reveal>{p.gallery.length + 1} boards from the project</p>
            </div>
            <ul className={s.gallery}>
              {p.gallery.map((g, i) => (
                <li key={g.src} className={span(i)} data-reveal="zoom" style={{ "--i": i % 3 === 2 ? 1 : 0 }}>
                  <Shot image={g} tone={p.tone} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section rule-top" aria-labelledby="features-title">
        <div className="container">
          <Split id="features-title" className={s.sectionTitle} text="What we made" />
          <ol className={s.features}>
            {p.features.map((f, i) => (
              <li key={f.title} data-reveal style={{ "--i": i }}>
                <span className={s.featureNo}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
          <div className={s.system}>
            <figure className={s.board} data-reveal="clip">
              <PaletteBoard project={p} />
              <figcaption>Palette</figcaption>
            </figure>
            <figure className={s.board} data-reveal="clip" style={{ "--i": 1 }}>
              <div className={s.typeBoard} style={{ "--tone": `var(${p.palette[0].token})`, "--tone-ink": `var(${p.palette[p.palette.length - 1].token})` }}>
                <p className={s.typeBig} aria-hidden="true">Aa</p>
                <p>{p.type}</p>
              </div>
              <figcaption>Type</figcaption>
            </figure>
          </div>
          <div className={s.credit} data-reveal>
            <p>{creditNote(p)}</p>
            <a href={p.source.href} className="btn-quiet" rel="noopener">
              {p.source.label} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className={s.nextSection} aria-label="Next project">
        <Link to={`/work/${next.slug}`} className={s.next} prefetch="intent" viewTransition>
          <div className="container">
            <span className={s.nextLabel}>Next project</span>
            <span className={s.nextName}>{next.name}</span>
          </div>
          <div className={s.nextMedia} aria-hidden="true"><ProjectCover project={next} /></div>
        </Link>
      </section>
    </>
  );
}
