import { Link } from "react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import Split from "../components/Split.jsx";
import Marquee from "../components/Marquee.jsx";
import { ProjectCover } from "../components/ProjectMedia.jsx";
import { projectBySlug, tools } from "../content/projects.js";
import { engagements, process, serviceQuestions, services } from "../content/services.js";
import { pageMeta } from "../content/site.js";
import s from "./services.module.css";

export const meta = () =>
  pageMeta({
    title: "Services",
    path: "/services",
    description: "Brand strategy, identity, websites, product design and motion from Plexia, designed and built under one roof.",
  });

const deliverables = services.flatMap((x) => x.deliverables.slice(0, 2));

export default function Services() {
  return (
    <>
      <section className={s.hero} aria-labelledby="services-title">
        <div className={`container ${s.heroGrid}`}>
          <Split as="h1" id="services-title" className={s.title} text="What we do" />
          <div className={s.heroSide}>
            <p className="lead muted" data-reveal style={{ "--i": 2 }}>Five disciplines, one team that designs and builds.</p>
            <nav aria-label="Services on this page" data-reveal style={{ "--i": 3 }}>
              <ol className={s.jump}>
                {services.map((x, i) => (
                  <li key={x.id}>
                    <a href={`#${x.id}`}><span>{String(i + 1).padStart(2, "0")}</span>{x.name}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <div className={s.band}><Marquee items={deliverables} speed={50} /></div>

      <section aria-label="Services in detail">
        <div className="container">
          {services.map((x, i) => {
            const rel = projectBySlug(x.related);
            return (
              <article key={x.id} id={x.id} className={s.service} aria-labelledby={`${x.id}-name`}>
                <div className={s.serviceHead}>
                  <span className={s.no}>{String(i + 1).padStart(2, "0")}</span>
                  <h2 id={`${x.id}-name`} className={s.serviceName} data-reveal>{x.name}</h2>
                </div>
                <div className={s.serviceBody}>
                  <p className={s.serviceLine} data-reveal>{x.line}</p>
                  <p className="muted" data-reveal style={{ "--i": 1 }}>{x.body}</p>
                  <div className={s.serviceCols}>
                    <div data-reveal style={{ "--i": 2 }}>
                      <h3 className={s.smallHead}>Deliverables</h3>
                      <ul className={s.tags}>{x.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                    </div>
                    <div data-reveal style={{ "--i": 3 }}>
                      <h3 className={s.smallHead}>You leave with</h3>
                      <p className={s.outcome}>{x.outcome}</p>
                    </div>
                  </div>
                </div>
                {rel && (
                  <Link to={`/work/${rel.slug}`} className={s.related} prefetch="intent" viewTransition data-reveal="clip">
                    <div className={s.relatedMedia}><ProjectCover project={rel} /></div>
                    <span className={s.relatedLabel}>See it in {rel.name} <ArrowUpRight size={16} aria-hidden="true" /></span>
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="section field" aria-labelledby="process-title">
        <div className="container">
          <div className={s.sectionHead}>
            <Split id="process-title" text="How a project runs" />
            <p className={s.sectionNote} data-reveal>Four stages, the same for a logo or a platform.</p>
          </div>
          <ol className={s.timeline}>
            {process.map((x, i) => (
              <li key={x.name} data-reveal style={{ "--i": i }}>
                <span className={s.timelineNo}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{x.name}</h3>
                <p>{x.line}</p>
                <ul>{x.includes.map((inc) => <li key={inc}>{inc}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="engage-title">
        <div className="container">
          <div className={s.sectionHead}>
            <Split id="engage-title" text="Ways to work together" />
            <p className={s.sectionNote} data-reveal>Common shapes for a project. Scope is set in the brief.</p>
          </div>
          <ol className={s.engagements}>
            {engagements.map((x, i) => (
              <li key={x.name} className={s.engagement} data-reveal style={{ "--i": i }}>
                <span className={s.no}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{x.name}</h3>
                <p className="muted">{x.line}</p>
                <ul>{x.includes.map((inc) => <li key={inc}>{inc}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-s rule-top" aria-labelledby="tools-title">
        <div className="container">
          <h2 id="tools-title" className={s.smallHead} data-reveal>Tools we build with</h2>
          <ul className={s.toolList}>
            {tools.map((t, i) => <li key={t} data-reveal style={{ "--i": i % 6 }}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="faq-title">
        <div className={`container ${s.faq}`}>
          <Split id="faq-title" className={s.faqTitle} text="Before you ask" />
          <div className={s.faqList}>
            {serviceQuestions.map((x, i) => (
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
