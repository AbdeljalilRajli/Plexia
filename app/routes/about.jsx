import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import Split from "../components/Split.jsx";
import ScrollText from "../components/ScrollText.jsx";
import Marquee from "../components/Marquee.jsx";
import MarkFigure from "../components/MarkFigure.jsx";
import { ProjectCover } from "../components/ProjectMedia.jsx";
import { projects, tools } from "../content/projects.js";
import { principles, services } from "../content/services.js";
import { pageMeta, site } from "../content/site.js";
import s from "./about.module.css";

export const meta = () =>
  pageMeta({
    title: "About",
    path: "/about",
    description: "Plexia is a concept digital agency from Marrakesh, created by designer and developer Abdeljalil Rajli as a portfolio project.",
  });

const pillars = [
  { name: "Insight", line: "Research before pixels." },
  { name: "Strategy", line: "A position in one sentence." },
  { name: "Design", line: "Systems, not one-off pieces." },
  { name: "Technology", line: "Tools a team can still run." },
  { name: "Development", line: "Fast, accessible, hand-built." },
];

const strip = projects.slice(1, 4);

export default function About() {
  return (
    <>
      <section className={s.hero} aria-labelledby="about-title">
        <div className={`container ${s.heroGrid}`}>
          <Split as="h1" id="about-title" className={s.title} text="Design and code, one studio." />
          <p className={s.lead} data-reveal style={{ "--i": 3 }}>Plexia is a concept agency from {site.city}: brands, websites and products, made end to end.</p>
        </div>
        <ul className={s.strip} aria-label="Recent work">
          {strip.map((p, i) => (
            <li key={p.slug} className={s[`strip${i}`]} data-reveal="clip" style={{ "--i": i + 2 }}>
              <Link to={`/work/${p.slug}`} prefetch="intent" viewTransition aria-label={`${p.name} case study`}>
                <ProjectCover project={p} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="story-title">
        <div className={`container ${s.story}`}>
          <h2 id="story-title" className={s.smallHead} data-reveal>The idea</h2>
          <div className={s.storyText}>
            <ScrollText className={s.statement} text="Most brands get a logo from one team, a site from another and an app from a third. We wanted one studio that does all three." />
            <div className={s.storyCols}>
              <p className="muted" data-reveal>Plexia started as a brand identity: a P drawn on a grid of circles and diagonals, and a teal palette stepped like a gradient.</p>
              <p className="muted" data-reveal style={{ "--i": 1 }}>This site turns that identity into the agency it was drawn for, and shows the products its designer has built since.</p>
            </div>
          </div>
        </div>
      </section>

      <div className={s.band}><Marquee items={services.map((x) => x.name)} size="l" speed={60} reverse /></div>

      <section className="section" aria-labelledby="pillars-title">
        <div className="container">
          <h2 id="pillars-title" className={s.smallHead} data-reveal>Five pillars, from our own brand board</h2>
          <ol className={s.pillars}>
            {pillars.map((p, i) => (
              <li key={p.name} data-reveal style={{ "--i": i }}>
                <span className={s.bar} style={{ "--bar": `var(--step-${i + 1})` }} aria-hidden="true" />
                <h3>{p.name}</h3>
                <p>{p.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="mark-title">
        <div className={`container ${s.markGrid}`}>
          <div className={s.markText}>
            <Split id="mark-title" className={s.sectionTitle} text="The grid behind the P" />
            <p className="muted" data-reveal>Our mark is drawn on a construction grid of circles and 45° diagonals. Move across the drawing to take it apart.</p>
            <a href={site.links.behance} className={s.textLink} rel="noopener" data-reveal>
              The full identity on Behance <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div data-reveal="fade"><MarkFigure /></div>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="principles-title">
        <div className="container">
          <Split id="principles-title" className={s.sectionTitle} text="How we work" />
          <ol className={s.principles}>
            {principles.map((p, i) => (
              <li key={p.title} data-reveal style={{ "--i": i }}>
                <span className={s.principleNo}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="person-title">
        <div className={`container ${s.person}`}>
          <div className={s.personHead}>
            <h2 id="person-title" className={s.smallHead} data-reveal>The person behind it</h2>
            <p className={s.personName} data-reveal>{site.author}</p>
            <p className="muted" data-reveal style={{ "--i": 1 }}>Designer and front-end developer in {site.city}. He draws the brands, designs the interfaces and writes the code.</p>
            <ul className={s.personLinks} data-reveal style={{ "--i": 2 }}>
              <li><a href={site.portfolio} rel="noopener">Portfolio <ArrowUpRight size={16} aria-hidden="true" /></a></li>
              <li><a href={site.links.behanceProfile} rel="noopener">Behance <ArrowUpRight size={16} aria-hidden="true" /></a></li>
              <li><a href={site.links.repo} rel="noopener">This site on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></li>
            </ul>
          </div>
          <div className={s.toolbox}>
            <h3 className={s.smallHead} data-reveal>Toolbox</h3>
            <ul className={s.toolList}>
              {tools.map((t, i) => <li key={t} data-reveal style={{ "--i": i % 6 }}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section field" aria-labelledby="honest-title">
        <div className={`container ${s.honestGrid}`}>
          <Split id="honest-title" className={s.sectionTitle} text="The honest part" />
          <div className={s.honestText}>
            <p data-reveal>
              Plexia doesn’t trade. It is a portfolio project by {site.author}. The projects on this site are his own design work, shown the way an agency would show them: two products he built himself, and brand identities from his Behance. Plexia had no part in any of them.
            </p>
            <p data-reveal style={{ "--i": 1 }}>Several of the identities were co-designed with Ezzaouini Abderrahim, and Plexia’s own with a fellow designer; each is credited on Behance.</p>
          </div>
        </div>
      </section>
    </>
  );
}
