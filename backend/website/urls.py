from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r"services", views.ServiceViewSet, basename="service")
router.register(r"why-choose-us", views.WhyChooseUsViewSet, basename="why-choose-us")
router.register(r"process-steps", views.ProcessStepViewSet, basename="process-step")
router.register(r"plans", views.MaintenancePlanViewSet, basename="plan")
router.register(r"testimonials", views.TestimonialViewSet, basename="testimonial")
router.register(r"gallery", views.GalleryImageViewSet, basename="gallery")
router.register(r"faqs", views.FAQItemViewSet, basename="faq")

urlpatterns = [
    path("site-settings/", views.SiteSettingsView.as_view(), name="site-settings"),
    path("hero/", views.HeroSectionView.as_view(), name="hero"),
    path("contact/", views.ContactSubmissionCreateView.as_view(), name="contact"),
    path("", include(router.urls)),
]
