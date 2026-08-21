# Puff & Paws — Artisan Dog Grooming Studio

Django + DRF backend, React (Vite/Tailwind) frontend, deployed as a single Render web service.

## Local development

**Backend**
```bash
cd backend
source venv/Scripts/activate   # Windows Git Bash
python manage.py runserver 127.0.0.1:8010
```

**Frontend** (separate terminal)
```bash
cd frontend
npm run dev
```
Vite proxies `/api` and `/media` to `http://127.0.0.1:8010`, so open the Vite URL it prints (e.g. http://localhost:5173).

Admin: http://127.0.0.1:8010/admin/ — `admin` / `admin12345`

Re-seed default content anytime: `python manage.py seed_content`

## Production build (single service)

```bash
cd frontend && npm run build   # outputs to backend/frontend_build
cd ../backend
python manage.py collectstatic --no-input
python manage.py migrate
python manage.py runserver 127.0.0.1:8010   # or gunicorn petcare.wsgi:application
```
Django serves the built React app, `/admin/`, and `/api/` all from one port.

## Deploying to Render

`render.yaml` defines a single web service (`rootDir: backend`, `build.sh`, gunicorn) plus a
**1GB persistent disk** mounted at `/var/data`. Both the sqlite database and all uploaded
media (images/videos) live on that disk via the `DATA_DIR` env var, so they survive every
deploy and restart — this requires Render's paid **Starter** plan or above; the free plan
cannot attach a persistent disk.

**Steps:**
1. Push this repo to GitHub.
2. In Render, choose **New → Blueprint**, point it at the repo — it reads `render.yaml`
   automatically and provisions the web service + disk.
3. First deploy runs `build.sh`, which installs deps, builds the frontend, migrates the
   database, then runs `python manage.py bootstrap`:
   - creates the `admin` / `admin12345` superuser
   - on a **brand-new** database only, loads `backend/content/fixtures/seed_data.json`
     (all current section content) and copies `backend/content/seed_media/` (the hero/process
     videos, team/product/gallery photos, etc. you already uploaded locally) onto the
     persistent disk at the exact paths the fixture references — so the live site looks
     identical to your local one on first boot, no manual re-upload needed.
   - on every later redeploy, `bootstrap` sees the database already has content and skips
     the seed step entirely, so nothing you edit from the live admin is ever overwritten.
4. Visit `https://<your-service>.onrender.com/admin/` and log in with `admin` / `admin12345`
   — **change this password immediately**, it's public in this repo.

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
