import { useEffect } from "react";
import s from "./Intro.module.css";

// The opening curtain: the logo rises on the brand teal, then the panel lifts away
// and the page's first section plays in behind it. The head script decides whether
// it runs (html.intro-run): once a session, never under reduced motion, never without scripts.
export default function Intro() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-run")) return;
    const t = setTimeout(() => html.classList.remove("intro-run"), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`intro ${s.intro}`} aria-hidden="true">
      <div className={s.mark}>
        <img src="/plexia-main-logo.png" alt="" width="406" height="103" />
      </div>
      <p className={s.line}>We build brands that click.</p>
    </div>
  );
}
