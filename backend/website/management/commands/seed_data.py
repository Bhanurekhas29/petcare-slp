import os
import shutil
from pathlib import Path

from django.conf import settings
from django.core.management import call_command
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from website.models import (
    SiteSettings, HeroSection, Service, WhyChooseUsItem,
    ProcessStep, MaintenancePlan, Testimonial, FAQItem,
)

FIXTURE_PATH = Path(settings.BASE_DIR) / "fixtures" / "website_data.json"
SEED_MEDIA_DIR = Path(settings.BASE_DIR) / "seed_media"


class Command(BaseCommand):
    help = "Creates the admin superuser and seeds default landing page content."

    def handle(self, *args, **options):
        User = get_user_model()
        username = os.environ.get("DJANGO_SUPERUSER_USERNAME", "admin")
        password = os.environ.get("DJANGO_SUPERUSER_PASSWORD", "admin12345")
        email = os.environ.get("DJANGO_SUPERUSER_EMAIL", "admin@example.com")

        if not User.objects.filter(username=username).exists():
            User.objects.create_superuser(username=username, email=email, password=password)
            self.stdout.write(self.style.SUCCESS(f"Superuser '{username}' created."))
        else:
            self.stdout.write(f"Superuser '{username}' already exists.")

        # The free Render plan has no persistent disk, so both the DB and
        # media/ are wiped on every deploy. Copy the real content images back
        # in before loading data that references them, so ImageField values
        # resolve to files that actually exist instead of 404ing.
        self.copy_seed_media()

        if not SiteSettings.objects.exists() and FIXTURE_PATH.exists():
            call_command("loaddata", str(FIXTURE_PATH))
            self.stdout.write(self.style.SUCCESS(f"Loaded content from {FIXTURE_PATH.name}."))
        else:
            self.seed_defaults()

        self.stdout.write(self.style.SUCCESS("Seed data created successfully."))

    def copy_seed_media(self):
        if not SEED_MEDIA_DIR.exists():
            return
        for src in SEED_MEDIA_DIR.rglob("*"):
            if src.is_dir():
                continue
            dest = Path(settings.MEDIA_ROOT) / src.relative_to(SEED_MEDIA_DIR)
            if dest.exists():
                continue
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dest)

    def seed_defaults(self):
        """Generic placeholder content, used only if no fixture is present."""
        SiteSettings.objects.get_or_create(pk=1, defaults=dict(
            site_name="CoolBreeze",
            site_tagline="AC Services",
            footer_about="Fast, reliable, affordable AC installation, repair, and maintenance — trusted by 10,000+ homes.",
            phone="+91 98765 43210",
            whatsapp_number="919876543210",
            email="support@coolbreeze.example",
            address="123 MG Road, Bengaluru",
            working_hours="Mon - Sun: 8:00 AM - 9:00 PM",
        ))

        HeroSection.objects.get_or_create(pk=1, defaults=dict(
            heading="CoolBreeze AC Services.",
            subheading="Fast. Reliable. Affordable.",
            button_text="Get a Free Quote",
            button_link="#contact",
        ))

        if not Service.objects.exists():
            services = [
                ("Diagnostic & Repair", "Technician-run diagnostics pinpoint the issue fast, so you get an honest fix, not a guess.", "diagnostic"),
                ("Preventative Maintenance", "Scheduled tune-ups catch small issues early and keep your system running efficiently all year.", "maintenance"),
                ("System Installation", "Certified installs for split, window, and central systems — sized right the first time.", "installation"),
            ]
            for i, (title, desc, illustration) in enumerate(services):
                Service.objects.create(title=title, description=desc, illustration=illustration, order=i)

        if not WhyChooseUsItem.objects.exists():
            items = [
                ("Certified Technicians", "Every technician is licensed, background-checked, and factory-trained.", "certified"),
                ("24/7 Emergency Support", "AC down at midnight? Our emergency line is staffed around the clock.", "support"),
                ("Upfront Pricing", "You approve a flat quote before we start — no surprise charges after.", "pricing"),
                ("90-Day Warranty", "Every repair and install is backed by our workmanship guarantee.", "warranty"),
                ("Dedicated Local Team", "The same crew who quotes the job is the crew who shows up to do it.", "team"),
                ("Same-Day Service", "Most calls booked before noon get a technician out the same day.", "speed"),
            ]
            for i, (title, desc, icon) in enumerate(items):
                WhyChooseUsItem.objects.create(title=title, description=desc, icon=icon, order=i)

        if not ProcessStep.objects.exists():
            steps = [
                (1, "Customer Books", "Schedule online or by phone in under two minutes.", "book"),
                (2, "Technician Arrives", "We text a live ETA and show up on time, in uniform.", "arrive"),
                (3, "Diagnostics", "A full system check pinpoints the issue before work begins.", "diagnose"),
                (4, "Job Completed", "You inspect the work and approve before we call it done.", "complete"),
            ]
            for num, title, desc, icon in steps:
                ProcessStep.objects.create(step_number=num, title=title, description=desc, icon=icon, order=num)

        if not MaintenancePlan.objects.exists():
            plans = [
                ("Basic", "For one AC unit, once a year.", 99, "1 annual tune-up\nPriority scheduling\n10% off repairs", False),
                ("Standard", "For one AC unit, twice a year.", 199, "2 seasonal tune-ups\nPriority scheduling\n15% off repairs\nNo overtime fees", True),
                ("Premium", "For up to 3 AC units, all year.", 390, "2 tune-ups per unit\nSame-day priority\n20% off repairs & parts\nFree filter replacements", False),
            ]
            for i, (name, desc, price, features, featured) in enumerate(plans):
                MaintenancePlan.objects.create(
                    name=name, description=desc, price=price, features=features,
                    is_featured=featured, order=i,
                )

        if not Testimonial.objects.exists():
            reviews = [
                ("Priya Sharma", 5, "Technician was on time, explained exactly what was wrong, and had my AC running cold again in under an hour.", "Mumbai"),
                ("Ramesh Kumar", 5, "Upfront quote, no surprise fees, and the maintenance plan already paid for itself after one repair.", "Bengaluru"),
                ("Arjun Nair", 5, "Called about a rattling outdoor unit, they had someone here the same afternoon. Quiet as new now.", "Chennai"),
            ]
            for i, (name, rating, review, loc) in enumerate(reviews):
                Testimonial.objects.create(customer_name=name, rating=rating, review=review, location=loc, order=i)

        if not FAQItem.objects.exists():
            faqs = [
                ("How quickly can a technician reach me?", "In most service areas, we offer same-day service within 2-4 hours of booking."),
                ("Do you service all AC brands?", "Yes — our technicians are factory-trained on all major split, window, and central AC brands."),
                ("Is there a warranty on repairs?", "Every repair is backed by a 90-day workmanship warranty, parts included."),
                ("How do I pay for the service?", "Cash, UPI, or card — you only pay once the work is complete and you're satisfied."),
            ]
            for i, (q, a) in enumerate(faqs):
                FAQItem.objects.create(question=q, answer=a, order=i)
