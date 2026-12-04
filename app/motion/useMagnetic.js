import { useEffect } from "react";

// Buttons lean toward the pointer a little, then settle back when it leaves.
// Fine pointers only, and never under reduced motion.
const SELECTOR = ".btn, .btn-quiet, [data-magnetic]";
const PULL = 0.28;

export default function useMagnetic() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active = null;
    const release = () => {
      if (active) active.style.translate = "";
      active = null;
    };
    const onMove = (e) => {
      const el = e.target.closest?.(SELECTOR);
      if (el !== active) release();
      if (!el) return;
      active = el;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * PULL;
      const y = (e.clientY - (r.top + r.height / 2)) * PULL;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", release);
      release();
    };
  }, []);
}
