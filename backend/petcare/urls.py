from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.views.generic import TemplateView
from django.views.static import serve as serve_media

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('content.urls')),
]

# django.conf.urls.static.static() no-ops when DEBUG=False, but this is a single
# small web service with no separate media host/CDN, so Django itself must keep
# serving uploaded media in production too, or every admin-uploaded image/video
# would 404 on Render. Wiring django.views.static.serve directly bypasses that
# DEBUG-only restriction.
urlpatterns += [
    re_path(r'^media/(?P<path>.*)$', serve_media, {'document_root': settings.MEDIA_ROOT}),
]

# Serve the built React SPA for every other route (must stay last).
urlpatterns += [
    re_path(r'^.*$', TemplateView.as_view(template_name='index.html'), name='spa'),
]
