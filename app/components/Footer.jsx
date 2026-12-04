import { Link, useLocation } from "react-router";
import { ArrowUpRight } from "lucide-react";
import Marquee from "./Marquee.jsx";
import EmailLine from "./EmailLine.jsx";
import { nav, site } from "../content/site.js";
import { projects } from "../content/projects.js";
import { services } from "../content/services.js";
import s from "./Footer.module.css";

// The site's one closing call to action lives here, so pages never stack a second one
// above it. The contact page already is the action, so it skips the band.
export default function Footer() {
  const { pathname } = useLocation();
  const onContact = pathname === "/contact";

  return (
    <footer className={s.footer}>
      {!onContact && (
        <section className={s.cta} aria-labelledby="cta-title">
          <Link to="/contact" className={s.ctaLink} prefetch="intent" viewTransition>
            <h2 id="cta-title" className="visually-hidden">Start a project</h2>
            <Marquee items={["Let’s build something that clicks", "Start a project"]} size="l" speed={36} />
            <span className={s.ctaButton} aria-hidden="true"><ArrowUpRight size={36} /></span>
          </Link>
          <div className={`container ${s.ctaRow}`}>
            <p className={s.ctaText}>Have a brand, a site or a product in mind? Tell us about it.</p>
            <EmailLine size="small" />
          </div>
        </section>
      )}

      <div className={`container ${s.body}`}>
        <div className={s.columns}>
          <div className={s.intro}>
            <img src="/plexia-main-logo.png" alt="Plexia" width="406" height="103" className={s.logo} loading="lazy" />
            <p className={s.tagline}>Brand identity, websites and product design, from {site.city}.</p>
          </div>
          <nav aria-label="Pages" className={s.col}>
            <h2 className={s.head}>Pages</h2>
            <ul>
              <li><Link to="/">Home</Link></li>
              {nav.map((x) => <li key={x.to}><Link to={x.to}>{x.label}</Link></li>)}
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Work" className={s.col}>
            <h2 className={s.head}>Work</h2>
            <ul>
              {projects.map((p) => <li key={p.slug}><Link to={`/work/${p.slug}`}>{p.name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Services" className={s.col}>
            <h2 className={s.head}>Services</h2>
            <ul>
              {services.map((x) => <li key={x.id}><Link to={`/services#${x.id}`}>{x.name}</Link></li>)}
            </ul>
          </nav>
          <div className={s.col}>
            <h2 className={s.head}>Elsewhere</h2>
            <ul>
              <li><a href={site.links.behanceProfile} rel="noopener">Behance</a></li>
              <li><a href={site.portfolio} rel="noopener">Designer’s portfolio</a></li>
              <li><a href={site.links.repo} rel="noopener">GitHub</a></li>
            </ul>
          </div>
        </div>

        <div className={s.base}>
          <p className={s.disclosure}>{site.disclosure}</p>
          <details className={s.credits}>
            <summary>Credits</summary>
            <ul>
              <li>Design and development: {site.author}. Plexia identity co-designed with a designer credited on Behance.</li>
              <li>Project screens from {site.author}’s own portfolio.</li>
              <li>Type: Unbounded (SIL Open Font License), Switzer (Fontshare licence). Icons: Lucide.</li>
              <li>Line figure on the Hairline engine by Lucas Marques (MIT).</li>
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
