import { Link } from "react-router";
import GridDrawing from "../components/GridDrawing.jsx";
import { pageMeta } from "../content/site.js";
import s from "./not-found.module.css";

export const meta = () => [...pageMeta({ title: "Page not found", path: "/404" }), { name: "robots", content: "noindex" }];

export default function NotFound() {
  return (
    <section className={s.page} aria-labelledby="nf-title">
      <div className={`container ${s.grid}`}>
        <div className={s.text}>
          <h1 id="nf-title">This page doesn’t exist.</h1>
          <p className="lead muted">It may have moved, or the link may be wrong.</p>
          <div className="actions">
            <Link to="/" className="btn" prefetch="intent" viewTransition>Back to home</Link>
          </div>
        </div>
        <div className={s.drawing}>
          <GridDrawing title="The construction grid with nothing drawn on it" labels={false} />
        </div>
      </div>
    </section>
  );
}
