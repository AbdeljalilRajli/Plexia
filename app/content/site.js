// Site-wide facts.
// Everything stated as fact about the people behind it must be true.

export const site = {
  name: "Plexia",
  tagline: "We build brands that click.",
  description:
    "Plexia designs brand identities, websites and digital products, and builds them too. Strategy, design and code, from Marrakesh.",
  url: "https://plexia-agency.vercel.app",
  author: "Abdeljalil Rajli",
  city: "Marrakesh",
  email: "rajli.contact@gmail.com",
  links: {
    behance: "https://www.behance.net/gallery/236707145/Plexia-Agency-Brand-Identity-Website-Development",
    repo: "https://github.com/AbdeljalilRajli/Plexia",
    behanceProfile: "https://www.behance.net/3abdeljalil",
  },
  portfolio: "https://www.3bdeljalil.com/",
};

export const nav = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
];

export function pageMeta({ title, description, path }) {
  const full = title ? `${title} · Plexia` : "Plexia · Brand identity, websites and product design";
  const desc = description ?? site.description;
  return [
    { title: full },
    { name: "description", content: desc },
    { property: "og:title", content: full },
    { property: "og:description", content: desc },
    { property: "og:type", content: "website" },
    { property: "og:url", content: site.url + (path ?? "/") },
    { property: "og:site_name", content: site.name },
    { property: "og:image", content: site.url + "/og.png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Plexia: we build brands that click. Brand identity, websites and product design." },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: full },
    { name: "twitter:description", content: desc },
    { name: "twitter:image", content: site.url + "/og.png" },
  ];
}
