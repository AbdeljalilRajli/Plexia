<div align="center">
  <img src="./public/plexia-main-logo.png" alt="Plexia" width="240">

  <p><strong>We build brands that click.</strong></p>
</div>

Plexia is a **fictional digital agency**, created by Abdeljalil Rajli as a portfolio project. The site is built like a real agency site, but the agency does not trade. The projects it shows are Abdeljalil's own design work, presented the way an agency would present them: two self-initiated products, and five brand identities first published on his Behance (some co-designed with Ezzaouini Abderrahim). Plexia had no part in any of them. No results, reviews or client logos appear on it.

- Brand identity on Behance: [Plexia Agency Brand Identity](https://www.behance.net/gallery/236707145/Plexia-Agency-Brand-Identity-Website-Development)
- Live site: https://plexia-agency.vercel.app

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero with a reel of product screens, services ticker, selected work, services with hover previews, a sticky stacking process, principles, tools, FAQ |
| `/work` | All projects, filterable by discipline, in a grid or a list |
| `/work/:slug` | Case studies: TalentScore and NestLux (products), Cortex IT, Le Palais d'Aya, Wire Up, Hayve and Aquilla (brand identities) |
| `/services` | Five services in detail with deliverables and related work, the process, ways to work together, tools, questions |
| `/about` | The idea, five pillars, an interactive drawing of the mark, principles, the person behind it, and the honest part |
| `/contact` | A project form that is honest about whether it is connected, and what happens next |

Each case study links to the live product or the full Behance project. Product screens load from [3bdeljalil.com](https://www.3bdeljalil.com/) and identity boards from Behance's image CDN. Every image is shown whole, at its own proportions.

## Stack

- React 19, React Router 8 (framework mode, every route prerendered to static HTML), Vite 7
- CSS Modules with cascade layers, OKLCH tokens, dark and light modes
- An interactive line drawing built on the [Hairline](https://hairline.lucasmarkes.com) engine (MIT)
- The design system is fixed in [design.md](design.md)

## Run it

Requires Node 20.19 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in build/client
npm run lint
```

`build/client` deploys to any static host. `vercel.json` and `netlify.toml` are included.

## Credits

- Brand identity: Abdeljalil Rajli, with a co-designer credited on Behance
- Website design and build: Abdeljalil Rajli
- Fonts: Unbounded (SIL Open Font License), Switzer (Fontshare / Indian Type Foundry free licence)
- Project images: Abdeljalil Rajli's portfolio and Behance; identities marked on Behance as co-designed are credited to Ezzaouini Abderrahim as well
- Hairline engine: Lucas Marques, MIT licence (`app/figures/hairline/LICENSE`)
- Icons: Lucide (ISC licence)

The Plexia wordmark uses ND Gambit, a commercial face; it appears only inside the logo images, and the site uses Unbounded for headings instead.
