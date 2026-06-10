# AI GitHub PR Reviewer — Frontend

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set your backend URL
cp .env.example .env
# Edit .env and set:
#   VITE_API_BASE_URL=https://your-deployed-backend.com

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build
```

## Project Structure

```
src/
├── api/
│   ├── config.js        ← Axios instance (reads VITE_API_BASE_URL from .env)
│   └── services.js      ← All API call functions — edit endpoints here
├── components/
│   ├── Navbar.jsx        ← Top navigation bar
│   └── UI.jsx            ← Shared primitives (StatCard, Badge, Spinner…)
├── hooks/
│   └── useFetch.js       ← Generic data-fetching hook with loading/error
├── pages/
│   ├── Landing.jsx       ← / (marketing + hero)
│   ├── Dashboard.jsx     ← /dashboard
│   ├── RepositoryDetails.jsx  ← /repository/:id
│   └── ReviewDetails.jsx      ← /review/:id
├── App.jsx               ← Router
├── main.jsx              ← Entry point
└── index.css             ← Tailwind + Google Fonts
```

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Your deployed backend base URL (no trailing slash) |

**Never put localhost here** — Vite inlines `VITE_*` at build time.  
For production this should be your hosted API (e.g. `https://api.yourapp.com`).

## API Endpoints Expected

| Method | Path | Used in |
|---|---|---|
| GET | `/api/dashboard/stats` | Dashboard |
| GET | `/api/repositories` | Dashboard |
| GET | `/api/repositories/:id` | Repository Details |
| GET | `/api/repositories/:id/prs` | Repository Details |
| GET | `/api/reviews` | Dashboard |
| GET | `/api/reviews/:id` | Review Details |
| GET | `/api/github/install-url` | Connect GitHub button |
