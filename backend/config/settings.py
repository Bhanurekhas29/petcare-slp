"""
Django settings for config project.
"""

from pathlib import Path
from decouple import config, Csv
import dj_database_url

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = config(
    "SECRET_KEY",
    default="django-insecure-h4^*+wdfgwn=ay==b_h&7al9lcakpngmp^d(v+ourfy+6c_mx@",
)

DEBUG = config("DEBUG", default=True, cast=bool)

ALLOWED_HOSTS = config("ALLOWED_HOSTS", default="localhost,127.0.0.1", cast=Csv())

RENDER_EXTERNAL_HOSTNAME = config("RENDER_EXTERNAL_HOSTNAME", default="")
if RENDER_EXTERNAL_HOSTNAME:
    ALLOWED_HOSTS.append(RENDER_EXTERNAL_HOSTNAME)
    CSRF_TRUSTED_ORIGINS = [f"https://{RENDER_EXTERNAL_HOSTNAME}"]
else:
    CSRF_TRUSTED_ORIGINS = []


INSTALLED_APPS = [
    "jazzmin",
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",
    "corsheaders",
    "website",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "frontend_build"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"


DATABASES = {
    "default": dj_database_url.config(
        default=f"sqlite:///{BASE_DIR / 'db.sqlite3'}",
        conn_max_age=600,
    )
}


AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]


LANGUAGE_CODE = "en-us"
TIME_ZONE = "Asia/Kolkata"
USE_I18N = True
USE_TZ = True


STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
STATICFILES_DIRS = [BASE_DIR / "frontend_build" / "assets"] if (BASE_DIR / "frontend_build" / "assets").exists() else []

# Vite emits asset URLs relative to site root (e.g. /assets/index-xxx.js), not
# under STATIC_URL — WHITENOISE_ROOT serves those directly, ahead of the
# Django urlconf's SPA catch-all route.
if (BASE_DIR / "frontend_build").exists():
    WHITENOISE_ROOT = BASE_DIR / "frontend_build"

STORAGES = {
    "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},
    "staticfiles": {"BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage"},
}

# Jazzmin's templates reference some static paths (e.g. "vendor/bootswatch")
# that never resolve to an actual collected file. Under the strict manifest
# storage above, WhiteNoise raises instead of falling back to the plain path,
# which crashes the whole admin dashboard render with a 500 right after login.
WHITENOISE_MANIFEST_STRICT = False

MEDIA_URL = "media/"
MEDIA_ROOT = BASE_DIR / "media"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"


CORS_ALLOWED_ORIGINS = config(
    "CORS_ALLOWED_ORIGINS",
    default="http://localhost:5173,http://127.0.0.1:5173",
    cast=Csv(),
)

REST_FRAMEWORK = {
    "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.AllowAny"],
    "DEFAULT_THROTTLE_CLASSES": [],
}

JAZZMIN_SETTINGS = {
    "site_title": "CoolBreeze Admin",
    "site_header": "CoolBreeze",
    "site_brand": "CoolBreeze Admin",
    "welcome_sign": "Welcome to CoolBreeze Admin",
    "copyright": "CoolBreeze AC Services",
    "show_sidebar": True,
    "navigation_expanded": False,
    "hide_apps": [],
    "hide_models": ["auth.Group"],
    "order_with_respect_to": [
        "website.SiteSettings",
        "website.HeroSection",
        "website.Service",
        "website.WhyChooseUsItem",
        "website.ProcessStep",
        "website.MaintenancePlan",
        "website.Testimonial",
        "website.GalleryImage",
        "website.FAQItem",
        "website.ContactSubmission",
    ],
    "icons": {
        "auth.User": "fas fa-user",
        "website.SiteSettings": "fas fa-cog",
        "website.HeroSection": "fas fa-image",
        "website.Service": "fas fa-tools",
        "website.WhyChooseUsItem": "fas fa-check-circle",
        "website.ProcessStep": "fas fa-list-ol",
        "website.MaintenancePlan": "fas fa-tags",
        "website.Testimonial": "fas fa-comment-dots",
        "website.GalleryImage": "fas fa-images",
        "website.FAQItem": "fas fa-question-circle",
        "website.ContactSubmission": "fas fa-envelope",
    },
    "related_modal_active": True,
}

JAZZMIN_UI_TWEAKS = {
    "navbar": "navbar-dark",
    "theme": "flatly",
}

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "handlers": {
        "console": {
            "class": "logging.StreamHandler",
        },
    },
    "root": {
        "handlers": ["console"],
        "level": "WARNING",
    },
    "loggers": {
        "django": {
            "handlers": ["console"],
            "level": "INFO",
            "propagate": False,
        },
        "django.request": {
            "handlers": ["console"],
            "level": "ERROR",
            "propagate": False,
        },
    },
}
