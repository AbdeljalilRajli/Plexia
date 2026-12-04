// What the agency offers. Plexia's five pillars (Insight, Strategy, Design,
// Technology, Development) from the brand board run through every service.

export const services = [
  {
    id: "strategy",
    name: "Brand strategy",
    line: "A position you can say in one sentence, and the plan that follows from it.",
    body: "We interview the people a brand has to reach, map what they compare it with, and write the positioning everyone signs before anything is designed.",
    deliverables: ["Audience research", "Positioning", "Messaging guide", "Naming"],
    outcome: "A one-page brand platform the whole team can repeat.",
    related: "hayve",
  },
  {
    id: "identity",
    name: "Brand identity",
    line: "Logos, type and colour drawn as one system, so they hold from app icon to shopfront.",
    body: "A mark, a palette and a type pairing built on one construction grid, plus the guidelines that keep them consistent when someone else uses them.",
    deliverables: ["Logo system", "Colour and type", "Brand guidelines", "Templates"],
    outcome: "A complete identity with the files and rules to use it.",
    related: "cortex-it",
  },
  {
    id: "web",
    name: "Websites",
    line: "Fast, accessible sites designed in the browser and built to be edited by your team.",
    body: "From a launch page to a full platform: design, front-end development, content management and the analytics to see what is working.",
    deliverables: ["UX and interface design", "Front-end development", "CMS setup", "Analytics"],
    outcome: "A live site, documented, that your team can update alone.",
    related: "nestlux",
  },
  {
    id: "product",
    name: "Product design",
    line: "Apps and dashboards that feel obvious the first time someone opens them.",
    body: "Flows, prototypes and a component library that designers and developers share, tested with real users before a line of production code.",
    deliverables: ["User flows", "Prototypes", "Design systems", "Web apps"],
    outcome: "A tested product and a design system to grow it.",
    related: "talentscore",
  },
  {
    id: "motion",
    name: "Motion and campaigns",
    line: "Launches, social and motion that speak in the brand's own voice.",
    body: "Launch sites, motion systems, social templates and campaign creative, planned around the channels your audience actually uses.",
    deliverables: ["Launch sites", "Motion design", "Social templates", "Campaign creative"],
    outcome: "A launch that looks like one brand on every screen.",
    related: "wire-up",
  },
];

export const process = [
  {
    name: "Discover",
    line: "A workshop, interviews and a written brief you approve before any design starts.",
    includes: ["Kick-off workshop", "Audience and competitor review", "Written brief"],
  },
  {
    name: "Define",
    line: "One sentence for the position, and the plan that follows from it.",
    includes: ["Positioning", "Sitemap or user flows", "Content plan"],
  },
  {
    name: "Design",
    line: "Identity and interfaces shown in real use, on real screens, never on a mood board.",
    includes: ["Identity or interface design", "Clickable prototype", "Two rounds of feedback"],
  },
  {
    name: "Deliver",
    line: "Launch, files, guidelines and a handover so the brand runs without us.",
    includes: ["Build and launch", "Guidelines and files", "Handover session"],
  },
];

export const engagements = [
  {
    name: "Brand sprint",
    line: "For a new business or a rebrand that needs to move fast.",
    includes: ["Positioning workshop", "Logo system", "Palette and type", "Starter guidelines"],
  },
  {
    name: "Website build",
    line: "For a brand that knows who it is and needs the site to show it.",
    includes: ["Sitemap and wireframes", "Interface design", "Development and CMS", "Launch support"],
  },
  {
    name: "Product partner",
    line: "For a team shipping an app that needs design and front-end on hand.",
    includes: ["Design system", "Feature design", "Front-end development", "Regular releases"],
  },
];

export const principles = [
  { title: "A brand is a system, not a logo.", text: "Every piece has to work next to the others: the mark, the site, the post, the shop sign." },
  { title: "Show it in use.", text: "We present work on real screens and real products, never on a mood board." },
  { title: "Design and code, one team.", text: "The people who draw the interface also build it, so nothing gets lost in a handover." },
  { title: "Leave nothing to guess.", text: "Guidelines, files and a walkthrough, so the brand keeps working when we step away." },
];

export const questions = [
  {
    q: "Is Plexia a real agency?",
    a: "No. Plexia is a concept agency created by Abdeljalil Rajli as a portfolio project. The projects are his own design and development work, shown the way an agency would show them.",
  },
  {
    q: "Are the projects client work?",
    a: "They are Abdeljalil's own design work. TalentScore and NestLux are products he designed and built himself. The brand identities were first published on his Behance, some co-designed with Ezzaouini Abderrahim. Plexia had no part in any of them, and no results or reviews are claimed.",
  },
  {
    q: "Can I work with the people behind it?",
    a: "Yes. Messages sent through the contact page reach Abdeljalil directly, and he is happy to talk about real projects.",
  },
  {
    q: "What do you build with?",
    a: "React, Next.js and TypeScript for the web; Framer Motion for motion; Supabase or Firebase when a product needs a back end.",
  },
  {
    q: "Can I see the code?",
    a: "This website's source is public on GitHub. The live projects link from each case study.",
  },
];

export const serviceQuestions = [
  {
    q: "Can I take one service on its own?",
    a: "Yes. Each discipline stands alone, and the engagements above are only common combinations, not packages you have to buy.",
  },
  {
    q: "Who owns the files at the end?",
    a: "You do. Source files, fonts licensed in your name, code in your repository and the guidelines that explain them.",
  },
  {
    q: "Do you write the copy?",
    a: "Positioning and key messages, yes. Long-form content works best when your team writes it and we shape it.",
  },
  {
    q: "Is any of this for hire?",
    a: "Plexia is a concept agency, so it takes no clients. The designer behind it does, and the contact page reaches him.",
  },
];
