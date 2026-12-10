import { useEffect, useRef } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, useLocation } from "react-router";
import "@fontsource-variable/unbounded/wght.css";
import "./styles/global.css";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import useReveal from "./motion/useReveal.js";
import useMagnetic from "./motion/useMagnetic.js";
import Intro from "./components/Intro.jsx";

export const links = () => [
  { rel: "icon", type: "image/png", href: "/plexia-mark.png" },
  { rel: "apple-touch-icon", href: "/plexia-mark.png" },
  { rel: "preconnect", href: "https://api.fontshare.com" },
  { rel: "preconnect", href: "https://cdn.fontshare.com", crossOrigin: "anonymous" },
  { rel: "stylesheet", href: "https://api.fontshare.com/v2/css?f[]=switzer@400,600&display=swap" },
];

// Runs before first paint so the page never flashes the wrong mode.
// No saved choice means dark: dark is the brand.
// The intro curtain plays once a session, and never under reduced motion.
const modeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var m=localStorage.getItem('plexia-mode');var r=m==='light'?'light':m==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):'dark';d.dataset.mode=r;if(!sessionStorage.getItem('plexia-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-run');sessionStorage.setItem('plexia-intro','1');}}catch(e){}})();`;

export function Layout({ children }) {
  return (
    <html lang="en" data-mode="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#202020" />
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function useFocusOnNavigate() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const h1 = document.querySelector("main h1");
    if (h1) {
      h1.setAttribute("tabindex", "-1");
      h1.focus({ preventScroll: true });
    }
  }, [pathname]);
}

export default function App() {
  useFocusOnNavigate();
  useReveal(useLocation().pathname);
  useMagnetic();
  return (
    <>
      <Intro />
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function ErrorBoundary({ error }) {
  const title = isRouteErrorResponse(error) ? `${error.status}` : "Something broke";
  return (
    <>
      <Nav />
      <main id="main" className="container section-pad">
        <h1>{title}</h1>
        <p className="lead">Something went wrong loading this page. Try the home page instead.</p>
        <p><a href="/">Back to home</a></p>
      </main>
    </>
  );
}
