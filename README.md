<<<<<<< HEAD
# Puff & Paws — Artisan Dog Grooming Studio

Django + DRF backend, React (Vite/Tailwind) frontend, deployed as a single Render web service.
=======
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
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08

## Local development

**Backend**
```bash
cd backend
<<<<<<< HEAD
source venv/Scripts/activate   # Windows Git Bash
python manage.py runserver 127.0.0.1:8010
=======
python -m venv ../backend_venv        # first time only
../backend_venv/Scripts/activate      # Windows: backend_venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_data            # creates admin/admin12345 + sample content
python manage.py runserver
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
```

**Frontend** (separate terminal)
```bash
cd frontend
<<<<<<< HEAD
npm run dev
```
Vite proxies `/api` and `/media` to `http://127.0.0.1:8010`, so open the Vite URL it prints (e.g. http://localhost:5173).

Admin: http://127.0.0.1:8010/admin/ — `admin` / `admin12345`

Re-seed default content anytime: `python manage.py seed_content`
=======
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
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08

## Production build (single service)

```bash
<<<<<<< HEAD
cd frontend && npm run build   # outputs to backend/frontend_build
cd ../backend
python manage.py collectstatic --no-input
python manage.py migrate
python manage.py runserver 127.0.0.1:8010   # or gunicorn petcare.wsgi:application
```
Django serves the built React app, `/admin/`, and `/api/` all from one port.

## Deploying to Render

`render.yaml` defines a single **free-plan** web service (`rootDir: backend`, `build.sh`,
gunicorn). The free plan has no persistent disk, so the sqlite database and uploaded media
live in the app's own ephemeral folder (`DATA_DIR` defaults to the backend directory) — that
storage survives idle spin-down/spin-up, but a **new deploy resets it to empty**.

**Steps:**
1. Push this repo to GitHub.
2. In Render, choose **New → Blueprint**, point it at the repo — it reads `render.yaml`
   automatically and provisions the free web service.
3. Every deploy runs `build.sh`, which installs deps, builds the frontend, migrates the
   database, then runs `python manage.py bootstrap`:
   - creates the `admin` / `admin12345` superuser
   - whenever the database comes up **empty** (every fresh deploy, since there's no disk),
     loads `backend/content/fixtures/seed_data.json` (all section content) and copies
     `backend/content/seed_media/` (hero/process videos, team/product/gallery photos, etc.)
     into place — so the live site always comes back looking exactly like your local one,
     no manual re-upload needed.
   - if the database already has content (e.g. you redeploy without the disk having reset),
     `bootstrap` skips seeding so it never overwrites live admin edits.
4. Visit `https://<your-service>.onrender.com/admin/` and log in with `admin` / `admin12345`
   — **change this password immediately**, it's public in this repo.

**Trade-off to know**: any change you make from the live `/admin/` (new testimonials, edited
prices, a new gallery photo, etc.) will be **lost on the next deploy**, since there's no disk
to persist it — the site just falls back to the repo's seed snapshot again. Content edits
committed via `seed_data.json`/`seed_media` (see below) *do* persist, since they come back
with every deploy. If you outgrow this (want to edit content live and have it stick), add a
paid **Starter** plan (~$7/mo) and a `disk:` block back into `render.yaml` mounted at e.g.
`/var/data`, with a `DATA_DIR` env var pointing at it — that's the full persistent setup this
project was originally built to support.

**Updating the seed snapshot**: if you want a *future* fresh deploy (e.g. a new environment)
to start from your current local content instead of the original seed, regenerate both from
your local backend:
```bash
cd backend
rm -rf content/seed_media && cp -r media content/seed_media
PYTHONUTF8=1 python manage.py dumpdata content.SiteSettings content.HeroSection \
  content.TreatmentTier content.ProcessStep content.WhyUsPoint content.Transformation \
  content.TeamMember content.Product content.Testimonial content.GalleryImage \
  content.FAQItem content.CTASection --indent 2 -o content/fixtures/seed_data.json
```
Then commit and push. This never affects an already-deployed site (bootstrap only seeds
once), only environments that haven't been provisioned yet.
=======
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
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
