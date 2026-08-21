# CoolBreeze AC Services — Landing Page

React (Vite + Tailwind) frontend, Django REST Framework backend, SQLite DB,
Jazzmin admin. Frontend is built and served by Django so the whole app is
one deployable service.

Design: powder blue (`sky-*`) + orange accent, Poppins (display) + Inter
(body), no dark/navy sections — matches the approved reference design.

## Project structure

```
backend/     Django project (config), website app (models/api/admin)
frontend/    React + Tailwind (Vite)
render.yaml  Render deployment config
```

## Local development

**Backend**
```bash
cd backend
python -m venv ../backend_venv        # first time only
../backend_venv/Scripts/activate      # Windows: backend_venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_data            # creates admin/admin12345 + sample content
python manage.py runserver
```

**Frontend** (separate terminal)
```bash
cd frontend
npm install
npm run dev
```

Vite dev server proxies `/api` and `/media` to `http://127.0.0.1:8000`, so run
the Django server first. Visit the Vite URL it prints (default
http://localhost:5173).

Admin panel: http://127.0.0.1:8000/admin/ — login `admin` / `admin12345`.

## Content editing

Every section is a model in Django admin under **Website**:

- **Site Settings** / **Hero Section** — singleton, editable but not deletable
- **Services** — 3 cards; pick a built-in illustration (Diagnostic, Maintenance,
  Installation) or upload a real photo to override it
- **Why Choose Us Items**, **Process Steps** — icon picked from a dropdown
- **Maintenance Plans** — pricing tiers; `features` is one line per bullet,
  `is_featured` marks the "Most Popular" plan
- **Testimonials**, **Gallery Images**, **FAQs** — straightforward content lists
- **Contact Submissions** — read-only, mark resolved once handled

No stock/placeholder photos are hardcoded anywhere — Hero, Services, Gallery,
and Testimonial images only appear once you upload them here. Empty sections
(e.g. Gallery with no images) simply don't render.

## Production build (single service)

```bash
cd frontend && npm run build     # outputs to ../backend/frontend_build
cd ../backend
python manage.py collectstatic --noinput
python manage.py migrate
gunicorn config.wsgi:application
```

Django serves the built `index.html`, its JS/CSS assets, `/api/*`, `/admin/`,
and `/media/*` all from one origin/port.

## Deploying to Render

1. Push this repo to GitHub.
2. In Render, "New +" → "Blueprint", point it at the repo — `render.yaml`
   at the root configures the service automatically.
3. Render gives you a single `https://<name>.onrender.com` URL serving
   everything.

**Note on SQLite persistence:** Render's free web-service tier has an
ephemeral filesystem — SQLite data resets on every redeploy or restart.
`seed_data` reseeds default content automatically on each deploy, but
anything added through the admin (services, gallery photos, plans, contact
leads) will be lost when the service restarts. For real persistence, either
upgrade to a paid Render instance with a persistent disk, or switch
`DATABASE_URL` to a managed Postgres instance (already wired up via
`dj-database-url`).
