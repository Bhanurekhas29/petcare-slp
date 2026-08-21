#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt

cd ../frontend
# Force a clean install every build: a cached node_modules from a different
# platform (or a prior broken build) triggers npm's optional-dependency bug
# (github.com/npm/cli/issues/4828), leaving rolldown's native binding missing.
rm -rf node_modules package-lock.json
npm install
npm run build
cd ../backend

python manage.py collectstatic --no-input
python manage.py migrate

# Creates the admin user always; loads seed content + media only on a brand
# new database (first deploy). Never touches data once the site has content,
# so it's safe to run on every redeploy.
PYTHONUTF8=1 python manage.py bootstrap
