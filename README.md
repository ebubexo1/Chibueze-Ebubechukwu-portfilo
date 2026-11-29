# Ebube Peter — Portfolio

A single-page portfolio for **Chibueze Ebubechukwu Peter**, a full-stack engineer in Lagos building SaaS, fintech and commerce products.

Built with React + Vite, Tailwind CSS and Framer Motion, with an optional Node/Express + MongoDB backend for the contact form and visit counter.

**Live:** https://chibueze-ebubechukwu-portfilo.vercel.app/

## Design

- Dark-first with a light theme toggle (persisted in `localStorage`)
- Near-black canvas, warm bone type and a lime accent, with Inter Tight, Instrument Serif and JetBrains Mono
- Fine grid, film grain, restrained scroll reveals and a scroll progress bar
- Command palette (`Ctrl/⌘ K`) for sections, projects and actions
- Fully responsive, keyboard-navigable, and print-friendly résumé at `/resume`

## Structure

```
/                     React + Vite frontend
  src/
    components/       Navbar, Hero, Work, About, Stack, Contact, Footer, CommandPalette…
    pages/            Home (single page) and Resume (/resume)
    hooks/            Theme, scroll spy
    data.js           All content: profile, projects, experience, stack
    lib/api.js        Contact + visit helpers (degrades gracefully without a backend)
/public
  projects/           Optimised WebP project imagery
  og.png              1200×630 social card
/server                Optional Node.js + Express + MongoDB backend
  routes/              /api/contact, /api/visits, /api/projects
  models/              Mongoose schemas
```

## Routes

| Path | Page |
|---|---|
| `/` | Home — Hero, selected work, about, stack, contact |
| `/resume` | Résumé with print-to-PDF styling |

## Running locally

### Frontend

```bash
npm install
npm run dev
```

Set `VITE_API_URL` in `.env` if the backend is not on `http://localhost:5000`:

```bash
cp .env.example .env
```

Without a backend, the contact form opens the visitor's email client with the message pre-filled — the site never dead-ends.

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
- **Backend**: Render, Railway or any Node host. Set `MONGODB_URI` and `CLIENT_ORIGIN`, then point `VITE_API_URL` at it on Vercel.

## Content

Everything editable lives in [`src/data.js`](src/data.js) — profile, stats, projects, experience, stack and capabilities. Project imagery lives in `public/projects/`.
