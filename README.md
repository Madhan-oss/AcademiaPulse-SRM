# Academia Pulse 🎓

A personal academic dashboard for SRM Academia — scrapes attendance, internal marks, and timetable from the academia portal and displays them on a premium animated dashboard.

## Stack

| Layer | Tech |
|-------|------|
| Frontend | React + Vite + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion |
| Backend | Python Flask + APScheduler + BeautifulSoup4 |
| Database | Neon PostgreSQL |
| Deploy | Vercel (frontend) · Render (backend) |

## Project Structure

```
academia-pulse/
├── frontend/     # React app
├── backend/      # Flask API
├── .gitignore
└── README.md
```

## Setup

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
cp .env.example .env    # fill in your credentials
flask run
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # set VITE_API_BASE_URL
npm run dev
```

## Environment Variables

### Backend (`.env`)

| Variable | Description |
|----------|-------------|
| `ACADEMIA_USERNAME` | Your SRM Academia username |
| `ACADEMIA_PASSWORD` | Your SRM Academia password |
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `SCRAPE_INTERVAL_MINUTES` | How often to auto-refresh (default: 60) |

### Frontend (`.env.local`)

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Backend URL (e.g. `https://academia-pulse-api.onrender.com`) |

> ⚠️ **Never commit `.env` files or credentials to git.**

## Scraper Status

The scraper uses **placeholder selectors** pending inspection of the real academia portal. After inspecting the login form and data pages via DevTools, update `backend/scraper.py` with:
- Real login URL and form field names
- Real attendance/marks/timetable page URLs and CSS selectors

## Database Schema

Run `backend/schema.sql` in your Neon SQL editor to create all tables.

## License

Personal use only. Not intended for distribution or multi-user deployment.
