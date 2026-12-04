import { projects } from "./app/content/projects.js";

// Static site: every route is prerendered to its own HTML file with its own meta,
// so the pages read without JavaScript and shared links show the right title.
export default {
  ssr: false,
  prerender: ["/", "/work", "/services", "/about", "/contact", ...projects.map((p) => `/work/${p.slug}`)],
};
