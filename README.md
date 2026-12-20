# 07Labs — Engineering ideas into products

07Labs is an **independent software company** building thoughtfully engineered
SaaS products, developer tools, and AI-powered systems.

> We build software that solves real-world problems — combining solid
> engineering, intelligent systems, and close attention to the people who
> use it.

- **Website:** [07labs.online](https://07labs.online)
- **GitHub:** [github.com/07labs-dev](https://github.com/07labs-dev)
- **Status:** First products in development

This repository contains the official 07Labs website — a single-page site that
introduces the company, how it works, and (as they launch) its products.

## What 07Labs does

07Labs is a product company built around engineering discipline. We turn
well-defined problems into dependable products, working across:

1. **Product engineering** — taking products from idea to working software
2. **SaaS applications** — software delivered as a service for the web
3. **Developer tools** — tools that help people build software
4. **Applied AI** — intelligent systems applied to real problems

We are an emerging company with a long-term view: discover the real problem
first, design and build with discipline, validate before shipping, and keep
improving after launch.

## How we work

Every product follows the same seven-phase cycle, then loops back to the start:

| #   | Phase      | What happens                                                                 |
| --- | ---------- | ---------------------------------------------------------------------------- |
| 01  | Discover   | Find the problem — understand real-world problems and opportunities before choosing technology. |
| 02  | Define     | Establish the direction — problem, target users, requirements, scope, and success criteria (the PRD). |
| 03  | Design     | Plan the experience — user journeys, interfaces, architecture, and technical decisions. |
| 04  | Develop    | Build the product — turn designs and specifications into working software.   |
| 05  | Validate   | Test the product — functionality, performance, security, accessibility, and reliability. |
| 06  | Deploy     | Ship to the world — release, configure infrastructure, and monitor.          |
| 07  | Evolve     | Improve continuously — fix bugs, listen to users, and add meaningful features. |

## Philosophy

Four principles guide every decision at 07Labs:

1. **Built with purpose.** Every product starts with a real problem and a clear
   reason to exist. If it doesn't make something meaningfully better, it
   doesn't get built.
2. **Designed for people.** Complexity stays in the system, not in the
   interface. Software should feel obvious from the first interaction.
3. **Engineered to scale.** Simple foundations, deliberate trade-offs, and code
   we're not afraid to change — so products can grow without breaking.
4. **Always experimenting.** We ship, measure, learn, and refine.
   Experimentation isn't a phase; it's how good products stay good.

## Products

Our first products are currently **in development**. Product names and public
details aren't final yet, so the product index on the website shows an honest
"opening soon" state until the first release is ready. Each product will be
introduced there with the problem it solves, how it works, and who it's for.

Focus areas: **SaaS · Developer tools · AI**

Follow development on [GitHub](https://github.com/07labs-dev).

## Contact

Have a problem worth solving, a product idea to explore, or a reason to work
together? We'd like to hear about it.

- **Business inquiries** — commercial questions, product partnerships, and
  licensing
- **Collaboration inquiries** — joint projects, integrations, and ideas worth
  exploring together

Direct contact by email is opening soon — we're preparing an official inbox.
Until then, our [GitHub organization](https://github.com/07labs-dev) is the
best place to find us.

## About this website

The site at [07labs.online](https://07labs.online) is a single-page marketing
site with the following sections:

| Section     | Anchor        | Content                                                    |
| ----------- | ------------- | ---------------------------------------------------------- |
| Hero        | `#top`        | "Engineering ideas into products" with calls to action     |
| About       | `#about`      | Who we are and the seven-phase product cycle               |
| Products    | `#products`   | Product index (opening soon until products launch)         |
| Philosophy  | `#philosophy` | The four principles above                                  |
| Contact     | `#contact`    | General CTA plus business and collaboration inquiries      |
| Footer      | —             | Site index, links, and copyright                           |

There is no backend, database, CMS, analytics, or client-side data fetching —
the build produces plain HTML, CSS, JS, and static assets.

### Tech stack

- **Next.js 16** (App Router) with static export (`output: "export"`)
- **React 19** and **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/turbopack`)
- **Lucide** icons
- **next/font** self-hosted Google Fonts: Archivo, Newsreader (italic),
  IBM Plex Mono

### Getting started

```bash
npm install
npm run dev       # local development at http://localhost:3005
npm run build     # production static export to ./out
npm run typecheck
npm run lint
```

Preview the exported site with any static file server:

```bash
npx serve out
# or: python3 -m http.server 4173 --directory out
```

### Deployment

Deployed on **Cloudflare Pages** as a static site:

- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Environment variables:** none required

Every route is prerendered at build time (`/`, `/404.html`, `/robots.txt`,
`/sitemap.xml`, icons). `public/_headers` provides baseline security headers
and long-lived caching for hashed assets.

### Project structure

```
src/
  app/            Layout, page, 404, robots, sitemap, global styles, icons
  components/
    layout/       Header, mobile menu, footer
    sections/     Hero, capabilities strip, About, Products, Philosophy, Contact
    ui/           Wordmark, buttons, links, section markers
  lib/
    site.ts       Site config, navigation, contact email, mailto helper
    products.ts   Product type and product list (empty until launch)
    product-cycle.ts  The seven-phase product cycle
    cn.ts         Class name helper
public/
  og-image.png    Social preview card (1200×630)
  _headers        Cloudflare Pages headers
```

### Editing content

Most content lives in `src/lib` and `src/components/sections`:

- **Company details, links, navigation:** `siteConfig` in `src/lib/site.ts`.
  Set `contactEmail` there once an official inbox exists — the contact
  section switches from "opening soon" to email links automatically.
- **Products:** add entries to the typed `products` array in
  `src/lib/products.ts`. The site shows an "in development" empty state while
  the array is empty, and a numbered product index once entries exist. Don't
  add placeholder products just to fill the index.
- **Copy:** page sections in `src/components/sections/*` and metadata in
  `src/app/layout.tsx`.

## License

© 07Labs. All rights reserved.
