import { Link } from "react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import Split from "../components/Split.jsx";
import ScrollText from "../components/ScrollText.jsx";
import LocalTime from "../components/LocalTime.jsx";
import Showreel from "../components/Showreel.jsx";
import ProjectRow from "../components/ProjectRow.jsx";
import { ProjectCover } from "../components/ProjectMedia.jsx";
import { projects, tools } from "../content/projects.js";
import { principles, process, questions, services } from "../content/services.js";
import { pageMeta } from "../content/site.js";
import s from "./home.module.css";

export const meta = () => pageMeta({ path: "/" });

const selected = projects.slice(0, 4);

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className={s.hero} aria-labelledby="hero-title">
        <div className={`container ${s.heroTop}`}>
          <p className={s.heroMeta} data-reveal="fade">
            <LocalTime />
            <span>Brand, web and product studio</span>
          </p>
        </div>
        <div className={`container ${s.heroText}`}>
          <Split as="h1" id="hero-title" className={s.title} text="We build brands that click." />
          <div className={s.heroSide}>
            <p className={s.lead} data-reveal style={{ "--i": 3 }}>
              A Marrakesh studio for brand identity, websites and digital products.
            </p>
            <div className="actions" data-reveal style={{ "--i": 4 }}>
              <Link to="/contact" className="btn" prefetch="intent" viewTransition>Start a project</Link>
              <Link to="/work" className="btn-quiet" prefetch="intent" viewTransition>See the work</Link>
            </div>
          </div>
        </div>
        <div className={s.reelWrap} data-reveal="slide" style={{ "--i": 5 }}>
          <Showreel projects={projects} />
        </div>
      </section>

      {/* 3. Intro */}
      <section className={`section ${s.intro}`} aria-labelledby="intro-title">
        <div className="container grid">
          <ScrollText as="h2" id="intro-title" className={s.introText} text="Strategy, design and code under one roof, so the brand you approve is the brand that ships." />
          <div className={s.introSide} data-reveal style={{ "--i": 2 }}>
            <p className="muted">
              Plexia works on five pillars from its own brand: insight, strategy, design, technology and development. The people who draw the interface also build it.
            </p>
            <Link to="/about" className={s.textLink} prefetch="intent" viewTransition>About the studio <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* 4. Selected work */}
      <section className="section rule-top" aria-labelledby="work-title">
        <div className="container">
          <div className={s.sectionHead}>
            <Split id="work-title" text="Selected work" />
            <p className={s.sectionNote} data-reveal>Two products we designed and built, and the identities behind five brands.</p>
          </div>
          <div className={s.rows}>
            {selected.map((p, i) => <ProjectRow key={p.slug} project={p} index={i} />)}
          </div>
          <div className={s.moreRow} data-reveal>
            <Link to="/work" className="btn-quiet" prefetch="intent" viewTransition>All projects</Link>
          </div>
        </div>
      </section>

      {/* 5. Services */}
      <section className="section rule-top" aria-labelledby="services-title">
        <div className="container">
          <div className={s.sectionHead}>
            <Split id="services-title" text="What we do" />
            <p className={s.sectionNote} data-reveal>Five disciplines. Take one, or take the whole brand.</p>
          </div>
          <ol className={s.services}>
            {services.map((x, i) => {
              const rel = projects.find((p) => p.slug === x.related);
              return (
                <li key={x.id} data-reveal style={{ "--i": i }}>
                  <Link to={`/services#${x.id}`} className={s.serviceRow} prefetch="intent" viewTransition>
                    <span className={s.serviceNo}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={s.serviceName}>{x.name}</span>
                    <span className={s.serviceLine}>{x.line}</span>
                    <span className={s.servicePeek} aria-hidden="true"><ProjectCover project={rel} /></span>
                    <ArrowUpRight className={s.serviceIcon} size={28} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6. Process: cards that stack as you scroll */}
      <section className={`section field ${s.process}`} aria-labelledby="process-title">
        <div className={`container ${s.processGrid}`}>
          <div className={s.processIntro}>
            <Split id="process-title" className={s.processTitle} text="Four steps, no surprises." />
            <p data-reveal>Every project runs the same way, whatever its size, so you always know what happens next.</p>
          </div>
          <ol className={s.stack}>
            {process.map((p, i) => (
              <li key={p.name} className={s.stackCard} style={{ "--n": i }}>
                <div className={s.stackHead}>
                  <span className={s.stepNo}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{p.name}</h3>
                </div>
                <p>{p.line}</p>
                <ul>
                  {p.includes.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. How we work */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <div className={s.sectionHead}>
            <Split id="why-title" text="Why Plexia" />
            <p className={s.sectionNote} data-reveal>What you can expect from every project.</p>
          </div>
          <ol className={s.principles}>
            {principles.map((p, i) => (
              <li key={p.title} data-reveal style={{ "--i": i }}>
                <span className={s.principleNo}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Toolbox */}
      <section className={`section-s rule-top ${s.tools}`} aria-labelledby="tools-title">
        <div className="container">
          <h2 id="tools-title" className={s.smallHead} data-reveal>Built with</h2>
          <ul className={s.toolList}>
            {tools.map((t, i) => <li key={t} data-reveal style={{ "--i": i % 6 }}>{t}</li>)}
          </ul>
        </div>
      </section>

      {/* 9. Questions */}
      <section className="section rule-top" aria-labelledby="faq-title">
        <div className={`container ${s.faq}`}>
          <div className={s.faqIntro}>
            <Split id="faq-title" text="Questions" />
            <p className="muted" data-reveal>The short answers. The long ones are a message away.</p>
          </div>
          <div className={s.faqList}>
            {questions.map((x, i) => (
              <details key={x.q} className={s.q} data-reveal style={{ "--i": i }}>
                <summary>{x.q}<Plus size={22} aria-hidden="true" className={s.qIcon} /></summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
