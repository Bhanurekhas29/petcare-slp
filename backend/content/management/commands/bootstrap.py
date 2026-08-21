import shutil
from pathlib import Path

from django.conf import settings
from django.contrib.auth.models import User
from django.core.management import call_command
from django.core.management.base import BaseCommand

from content.models import SiteSettings

SEED_MEDIA_DIR = Path(settings.BASE_DIR) / 'content' / 'seed_media'
FIXTURE = 'seed_data'


class Command(BaseCommand):
    help = (
        'One-time production bootstrap: creates the admin superuser and, on a fresh '
        'database only, loads the seed content fixture plus its matching media files '
        'onto the persistent disk. Safe to run on every deploy — it no-ops once the '
        'site already has content, so it never overwrites edits made from the admin.'
    )

    def handle(self, *args, **options):
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@puffandpaws.com', 'admin12345')
            self.stdout.write(self.style.SUCCESS('Created superuser admin/admin12345'))
        else:
            self.stdout.write('Superuser admin already exists')

        if SiteSettings.objects.exists():
            self.stdout.write('Content already provisioned — skipping seed (admin edits are preserved).')
            return

        self._copy_seed_media()
        call_command('loaddata', FIXTURE)
        self.stdout.write(self.style.SUCCESS('Loaded seed content and media.'))

    def _copy_seed_media(self):
        if not SEED_MEDIA_DIR.exists():
            self.stdout.write(self.style.WARNING(f'No seed media found at {SEED_MEDIA_DIR}, skipping.'))
            return
        media_root = Path(settings.MEDIA_ROOT)
        media_root.mkdir(parents=True, exist_ok=True)
        for src in SEED_MEDIA_DIR.rglob('*'):
            if src.is_dir():
                continue
            rel = src.relative_to(SEED_MEDIA_DIR)
            dest = media_root / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dest)
        self.stdout.write(self.style.SUCCESS(f'Copied seed media into {media_root}'))
