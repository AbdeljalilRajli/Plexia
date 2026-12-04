// Site-wide facts. Plexia is a fictional digital agency: a portfolio project.
// Everything stated as fact about the people behind it must be true.

export const site = {
  name: "Plexia",
  tagline: "We build brands that click.",
  description:
    "Plexia is a concept digital agency for brand identity, websites and product design, created by Abdeljalil Rajli as a portfolio project. The work shown is his own.",
  url: "https://plexia-agency.vercel.app",
  author: "Abdeljalil Rajli",
  city: "Marrakesh",
  // Not supplied yet: shown as a text slot until the owner adds it.
  email: null,
  links: {
    behance: "https://www.behance.net/gallery/236707145/Plexia-Agency-Brand-Identity-Website-Development",
    repo: "https://github.com/AbdeljalilRajli/Plexia",
    behanceProfile: "https://www.behance.net/3abdeljalil",
  },
  disclosure:
    "Plexia is a fictional agency, created by Abdeljalil Rajli as a portfolio project. The projects shown are his own design work: two self-initiated products, and brand identities first published on his Behance, some co-designed with Ezzaouini Abderrahim. Plexia had no part in any of them.",
  portfolio: "https://www.3bdeljalil.com/",
};

export const nav = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
];

export function pageMeta({ title, description, path }) {
  const full = title ? `${title} · Plexia` : "Plexia · Digital agency concept";
  const desc = description ?? site.description;
  return [
    { title: full },
    { name: "description", content: desc },
    { property: "og:title", content: full },
    { property: "og:description", content: desc },
    { property: "og:type", content: "website" },
    { property: "og:url", content: site.url + (path ?? "/") },
    { property: "og:image", content: site.url + "/plexia-main-logo.png" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
