#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt

cd ../frontend
<<<<<<< HEAD
# Force a fully clean install every build: a cached node_modules AND a cached
# ~/.npm download cache (Render persists both between builds) can carry over a
# broken/wrong-platform entry for rolldown's native binding, triggering npm's
# long-standing optional-dependency bug (github.com/npm/cli/issues/4828).
rm -rf node_modules package-lock.json
npm cache clean --force
=======
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
npm install
npm run build
cd ../backend

<<<<<<< HEAD
python manage.py collectstatic --no-input
python manage.py migrate

# Creates the admin user always; loads seed content + media only on a brand
# new database (first deploy). Never touches data once the site has content,
# so it's safe to run on every redeploy.
PYTHONUTF8=1 python manage.py bootstrap
=======
python manage.py collectstatic --noinput
python manage.py migrate
python manage.py seed_data
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
