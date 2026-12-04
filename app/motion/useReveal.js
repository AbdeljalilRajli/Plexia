import { useEffect } from "react";

// Watches the page for [data-reveal] and .split elements and marks them
// .is-in as they enter the viewport. Without JavaScript nothing is hidden:
// the hidden start state only applies under html.js (see global.css).
export default function useReveal(pathname) {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = "[data-reveal]:not(.is-in), .split:not(.is-in)";

    if (reduce || !("IntersectionObserver" in window)) {
      const all = () => document.querySelectorAll(selector).forEach((el) => el.classList.add("is-in"));
      all();
      const mo = new MutationObserver(all);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const show = (el, io) => {
      el.classList.add("is-in");
      io.unobserve(el);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Reveal what is in view, and anything a fast scroll already carried past.
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) show(e.target, io);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const scan = () => document.querySelectorAll(selector).forEach((el) => io.observe(el));
    scan();

    // A fling can carry an element through the viewport between two observer
    // checks; on scroll, anything whose top has risen into view is shown.
    let frame = 0;
    const sweep = () => {
      frame = 0;
      const line = innerHeight * 0.94;
      document.querySelectorAll(selector).forEach((el) => {
        if (el.getBoundingClientRect().top < line) show(el, io);
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(sweep); };
    addEventListener("scroll", onScroll, { passive: true });

    // New content (a filtered grid, a footer) joins the watch.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
}
