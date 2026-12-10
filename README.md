# Ebube Peter — Portfolio

A portfolio for **Chibueze Ebubechukwu Peter**, a full-stack engineer in Lagos building SaaS, fintech and commerce products. One anchored home page, plus a written case study for every project.

Built with React + Vite, Tailwind CSS and Framer Motion, with an optional Node/Express + MongoDB backend for the contact form and visit counter.

**Live:** https://chibueze-ebubechukwu-portfilo.vercel.app/

## Design

- Dark-first with a light theme toggle (persisted in `localStorage`)
- Near-black canvas, warm bone type and a lime accent, with Inter Tight, Instrument Serif and JetBrains Mono
- Fine grid, film grain, restrained scroll reveals and a scroll progress bar
- Command palette (`Ctrl/⌘ K`) for sections, case studies and actions
- Fully responsive, keyboard-navigable, and print-friendly résumé at `/resume`
- A deep case study for every project at `/work/:slug`

## Structure

```
/                     React + Vite frontend
  src/
    components/       Navbar, Hero, Work, About, Stack, Contact, Footer, CommandPalette…
    pages/            Home, CaseStudy (/work/:slug) and Resume (/resume)
    hooks/            Theme, scroll spy, per-page meta
    data.js           All content: profile, projects, case studies, experience, stack
    lib/api.js        Contact delivery + visit helpers
/public
  projects/           Optimised WebP project imagery
  og.png              1200×630 social card
  sitemap.xml         Home, case studies and résumé
  robots.txt          Crawl rules
/api                   Vercel function: contact delivery via Resend
/server                Optional Node.js + Express + MongoDB backend
  routes/              /api/contact, /api/visits, /api/projects
  models/              Mongoose schemas
```

## Routes

| Path | Page |
|---|---|
| `/` | Home — Hero, selected work, about, stack, contact |
| `/work/:slug` | Project case study |
| `/cv` | One-page front-end CV, print/PDF ready |
| `/resume` | Résumé with print-to-PDF styling |

## Contact delivery

The form never calls `localhost` from a deployed build — that is what can trigger a browser local-network permission prompt. It tries these routes in order:

1. **Built-in serverless function** — `api/contact.js` sends through [Resend](https://resend.com). Add `RESEND_API_KEY` in your Vercel project settings (plus optional `CONTACT_TO` and `CONTACT_FROM`). No extra backend needed.
2. `VITE_API_URL` — your own Express backend (`POST /api/contact`).
3. `VITE_EMAILJS_*` — send straight from the browser with EmailJS.

If none are configured, submitting the form shows an explicit choice: open the draft in Gmail, copy the message, or open your mail app. Nothing opens on its own, so there is no "allow this site to open…" prompt.

## Running locally

### Frontend

```bash
npm install
npm run dev
```

Set `VITE_API_URL` in `.env` if you run the Express backend. Without any env vars, the form falls back to the explicit Gmail / copy / mail-app choice:

```bash
cp .env.example .env
```

### Backend (optional)

```bash
cd server
npm install
cp .env.example .env   # add your MongoDB Atlas connection string
npm run dev
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint over the app and server |

## API endpoints

- `POST /api/contact` — submit the contact form (rate-limited to 5 requests / 15 min)
- `POST /api/visits` — increments and returns the visitor count
- `GET /api/visits` — returns the current visitor count
- `GET /api/projects` — returns projects stored in MongoDB (the frontend uses static data in `src/data.js`)

## Deployment

- **Frontend**: Vercel. The included `vercel.json` adds the SPA rewrite rule needed for client-side routing.
- **Contact function**: add `RESEND_API_KEY` in Vercel project settings. Until then the form deliberately lands on the Gmail / copy / mail-app step instead of failing.
- **Backend**: Render, Railway or any Node host. Set `MONGODB_URI` and `CLIENT_ORIGIN`, then point `VITE_API_URL` at it on Vercel.

## Content

Everything editable lives in [`src/data.js`](src/data.js) — profile, stats, projects, experience, stack and capabilities. Project imagery lives in `public/projects/`.
