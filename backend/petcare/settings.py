"""
Django settings for petcare project.
"""

from pathlib import Path
from decouple import config, Csv

BASE_DIR = Path(__file__).resolve().parent.parent

# On Render, DATA_DIR points at the mounted persistent disk so both the sqlite
# database and uploaded media survive deploys/restarts. Locally it defaults to
# the project folder, same as before.
DATA_DIR = Path(config('DATA_DIR', default=str(BASE_DIR)))

SECRET_KEY = config('SECRET_KEY', default='django-insecure-t#&!(vpcemo4ak65%d%bdc2d)%#yys%i@v_0h$yh(ki_74y205')

DEBUG = config('DEBUG', default=True, cast=bool)

ALLOWED_HOSTS = config('ALLOWED_HOSTS', default='localhost,127.0.0.1', cast=Csv())

CSRF_TRUSTED_ORIGINS = config('CSRF_TRUSTED_ORIGINS', default='', cast=Csv())


# Application definition

INSTALLED_APPS = [
    'jazzmin',
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'corsheaders',
    'content',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'petcare.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'frontend_build'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'petcare.wsgi.application'


DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': DATA_DIR / 'db.sqlite3',
    }
}


AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]


LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True


# Static & media files

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

# The built React app (frontend_build/assets/*.js|css, favicon, etc.) is served
# straight from the site root by whitenoise, matching Vite's default '/assets/...' paths.
WHITENOISE_ROOT = BASE_DIR / 'frontend_build'

MEDIA_URL = 'media/'
MEDIA_ROOT = DATA_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'


# CORS (dev: allow the Vite dev server to call the API)
CORS_ALLOWED_ORIGINS = config(
    'CORS_ALLOWED_ORIGINS',
    default='http://localhost:5173,http://127.0.0.1:5173',
    cast=Csv(),
)

REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
    'DEFAULT_AUTHENTICATION_CLASSES': [],
}


# Jazzmin admin UI

JAZZMIN_SETTINGS = {
    'site_title': 'Vetri Pet Care Admin',
    'site_header': 'Vetri Pet Care',
    'site_brand': 'Vetri Pet Care Admin',
    'welcome_sign': 'Welcome to the Vetri Pet Care content manager',
    'copyright': 'Vetri Pet Care',
    'search_model': [],
    'show_sidebar': True,
    'navigation_expanded': False,
    'hide_apps': [],
    'hide_models': [],
    'order_with_respect_to': ['content'],
    'icons': {
        'auth.user': 'fas fa-user',
        'auth.Group': 'fas fa-users',
        'content.SiteSettings': 'fas fa-cog',
        'content.HeroSection': 'fas fa-star',
        'content.TreatmentTier': 'fas fa-tags',
        'content.ProcessStep': 'fas fa-shoe-prints',
        'content.WhyUsPoint': 'fas fa-heart',
        'content.Transformation': 'fas fa-images',
        'content.TeamMember': 'fas fa-user-md',
        'content.Product': 'fas fa-pump-soap',
        'content.Testimonial': 'fas fa-quote-left',
        'content.GalleryImage': 'fas fa-photo-video',
        'content.FAQItem': 'fas fa-question-circle',
        'content.CTASection': 'fas fa-bullhorn',
        'content.ContactMessage': 'fas fa-envelope',
    },
    'related_modal_active': True,
}

JAZZMIN_UI_TWEAKS = {
    'theme': 'flatly',
    'navbar_small_text': False,
    'sidebar_nav_small_text': False,
    'sidebar_nav_flat_style': True,
}
