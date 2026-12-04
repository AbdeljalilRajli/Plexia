import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import ModeSwitch from "./ModeSwitch.jsx";
import { ProjectCover } from "./ProjectMedia.jsx";
import { nav } from "../content/site.js";
import { projects } from "../content/projects.js";
import s from "./Nav.module.css";

const latest = projects[0];

export default function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  // Slide away while reading down the page; come back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (Math.abs(y - last) > 6) setHidden(y > last && y > 240);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () => [toggleRef.current, ...panel.querySelectorAll("a, button")];
    panel.querySelector("a")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab") {
        const list = focusables();
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const menuLinks = [{ to: "/", label: "Home" }, ...nav, { to: "/contact", label: "Contact" }];

  return (
    <header className={s.bar} data-hidden={hidden && !open} data-scrolled={scrolled || open}>
      <div className={`container ${s.inner}`}>
        <Link to="/" className={s.brand} aria-label="Plexia, home">
          <img src="/plexia-main-logo.png" alt="" width="406" height="103" className={s.logo} />
        </Link>

        <nav aria-label="Main" className={s.links}>
          {nav.map((it) => (
            <NavLink key={it.to} to={it.to} className={({ isActive }) => `${s.link} ${isActive ? s.active : ""}`} prefetch="intent" viewTransition>
              <span className={s.roll}><span data-text={it.label}>{it.label}</span></span>
            </NavLink>
          ))}
          <ModeSwitch />
          <Link to="/contact" className={s.contact} prefetch="intent" viewTransition>
            Start a project
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={s.toggle}
          aria-expanded={open}
          aria-controls="menu-panel"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={s.bars} aria-hidden="true"><span /><span /></span>
        </button>
      </div>

      <div className={s.scrim} data-open={open} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="menu-panel" ref={panelRef} className={s.panel} data-open={open} inert={!open || undefined}>
        <nav aria-label="Menu">
          <ul className={s.menuList}>
            {menuLinks.map((x, i) => (
              <li key={x.to} style={{ "--i": i }}>
                <Link to={x.to} className={`${s.menuLink} ${pathname === x.to ? s.menuActive : ""}`}>
                  <span className={s.menuText}>{x.label}</span>
                  <span className={s.menuNo}>{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link to={`/work/${latest.slug}`} className={s.latest} style={{ "--i": menuLinks.length }}>
          <div className={s.latestMedia}><ProjectCover project={latest} /></div>
          <div>
            <span className={s.latestLabel}>Latest project</span>
            <span className={s.latestName}>{latest.name}</span>
          </div>
        </Link>
        <div className={s.panelFoot} style={{ "--i": menuLinks.length + 1 }}>
          <ModeSwitch />
          <Link to="/contact" className={s.panelCta}>Start a project</Link>
        </div>
      </div>
    </header>
  );
}
