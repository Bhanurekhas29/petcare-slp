#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt

cd ../frontend
npm install
npm run build
cd ../backend

python manage.py collectstatic --no-input
python manage.py migrate

# Creates the admin user always; loads seed content + media only on a brand
# new database (first deploy). Never touches data once the site has content,
# so it's safe to run on every redeploy.
PYTHONUTF8=1 python manage.py bootstrap
