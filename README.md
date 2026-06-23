# POPS Field Guide NYC

A modern, civic field guide to New York City's Privately Owned Public
Spaces (POPS) — built to help regular New Yorkers (and urbanists) answer:

1. What does this POPS actually look like?
2. Where is it and how do I enter it?
3. What is the best thing to do there?
4. What is nearby?
5. Is it actually open, accessible, maintained, and usable?
6. If not, who can I contact?

This is **not** a ratings/reviews site. There are no star ratings — design
quality is described through tags, status labels, and a descriptive
"design profile" (Strong / Mixed / Limited / Unknown) instead.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **React Leaflet** (OpenStreetMap/Carto tiles) for the map view
- **lucide-react** for icons
- Sample data lives in [`src/data/pops.ts`](src/data/pops.ts) as typed
  records (`src/types/pops.ts`) — no database or backend yet

## Pages

| Route | Description |
| --- | --- |
| `/` | Home / discovery — featured spaces, "best for" rows, what is a POPS |
| `/map` | Map + list view with filters (indoor/outdoor, seating, lunch, rain, quiet, near subway, status) |
| `/pops/[slug]` | Full detail page — feel, best things to do, how to enter, amenities, design profile, nearby, status, responsible party |
| `/guide` | "What Makes a Good POPS?" — educational design-guide page |
| `/report` | Guided "what problem did you notice?" flow pointing to 311 / DCP / APOPS |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Data model & future expansion

The data model (`src/types/pops.ts`) is intentionally structured so this
can grow beyond POPS into a broader "places to sit" map (parks, libraries,
waterfront seating, etc.):

- `category: "pops"` is set on every record today, but the field exists so
  future records can use other space categories without changing the
  shape of existing data.
- Tag-based fields (`goodFor`, `amenities`) generalize across space types
  rather than being POPS-specific.
- Records are plain objects today (`src/data/pops.ts`); swapping this for
  a fetch from NYC Open Data / DCP's POPS dataset means implementing a
  loader that returns the same `PopsRecord[]` shape — no page or component
  changes required.

## Deployment

Deployed on [Vercel](https://vercel.com). Any push to `main` redeploys
automatically once the project is linked.

```bash
npx vercel        # first-time link + preview deploy
npx vercel --prod # production deploy
```

## Project status

This is an MVP with sample data for 10 real NYC POPS. No accounts,
crowdsourcing, or live 311 integration yet — see `/report` for how that
flow is scoped to expand later.
