import { useEffect, useRef, useState } from "react";
import s from "./HairlineFigure.module.css";

// Mounts a Hairline figure when it scrolls near view. Until then (and without JS)
// the `fallback` drawing shows, so the prerendered page is never an empty plate.
// Colours come from the site tokens through --hairline-* variables, so the
// mode switch restyles the figure live.
export default function HairlineFigure({ load, fallback, label }) {
  const stageRef = useRef(null);
  const handleRef = useRef(null);
  const tourRef = useRef(null);
  const hlRef = useRef(null);
  const figRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [read, setRead] = useState("rest");
  const [intensity, setIntensity] = useState(0.5);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    let cancelled = false;
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const [{ default: HL }, { figure }] = await Promise.all([import("../figures/hairline/kernel.js"), load()]);
        if (cancelled) return;
        hlRef.current = HL;
        figRef.current = figure;
        HL.inject(document);
        stage.setAttribute("data-hairline", figure.name);
        const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
        let text = "rest";
        const readOut = {
          get textContent() { return text; },
          set textContent(v) { text = v == null ? "" : String(v); setRead(text); },
        };
        handleRef.current = figure.mount({ stage, svg, read: readOut }, figure.range[1]);
        setReady(true);
      },
      { rootMargin: "200px" },
    );
    io.observe(stage);
    return () => {
      cancelled = true;
      io.disconnect();
      tourRef.current?.stop();
      handleRef.current?.destroy();
      handleRef.current = null;
      stage.removeAttribute("data-hairline");
      stage.querySelector("svg")?.remove();
    };
  }, [load]);

  function onIntensity(e) {
    const i = Number(e.target.value);
    setIntensity(i);
    const [lo, mid, hi] = figRef.current?.range ?? [0, 0, 0];
    const v = i <= 0.5 ? lo + (i / 0.5) * (mid - lo) : mid + ((i - 0.5) / 0.5) * (hi - mid);
    handleRef.current?.set(v);
  }

  function togglePlay() {
    if (playing) {
      tourRef.current?.stop();
      tourRef.current = null;
      setPlaying(false);
    } else if (hlRef.current) {
      tourRef.current = hlRef.current.tour(stageRef.current, figRef.current.tour ?? hlRef.current.LAP, () => {});
      setPlaying(true);
    }
  }

  return (
    <figure className={s.figure}>
      <div className={s.frame}>
        <div ref={stageRef} className={s.stage} role="img" aria-label={label} />
        {!ready && <div className={s.fallback}>{fallback}</div>}
      </div>
      <figcaption className={s.bar}>
        <span className={s.read} aria-live="off">{ready ? read : "rest"}</span>
        <label className={s.slider}>
          <span>Gap</span>
          <input type="range" min="0" max="1" step="0.01" value={intensity} onChange={onIntensity} disabled={!ready} />
        </label>
        <button type="button" className="btn-quiet" onClick={togglePlay} disabled={!ready} aria-pressed={playing}>
          {playing ? "Stop" : "Walk through it"}
        </button>
      </figcaption>
    </figure>
  );
}
