from django.contrib import admin
from django.urls import path, re_path, include
from django.conf import settings
from django.views.generic import TemplateView
from django.views.static import serve as serve_static

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("website.urls")),
    path("", TemplateView.as_view(template_name="index.html"), name="home"),
]

# Served directly by Django regardless of DEBUG — small-scale single-service
# deployment with no separate object storage / CDN in front of media.
urlpatterns += [
    re_path(r"^media/(?P<path>.*)$", serve_static, {"document_root": settings.MEDIA_ROOT}),
]

# Catch-all so client-side anchor/route refreshes still resolve to the SPA shell.
urlpatterns += [
    path("<path:resource>", TemplateView.as_view(template_name="index.html")),
]
