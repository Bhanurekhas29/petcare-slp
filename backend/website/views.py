from rest_framework import viewsets, generics, status
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from .models import (
    SiteSettings, HeroSection, Service, WhyChooseUsItem,
    ProcessStep, MaintenancePlan, Testimonial, GalleryImage,
    FAQItem, ContactSubmission,
)
from .serializers import (
    SiteSettingsSerializer, HeroSectionSerializer, ServiceSerializer,
    WhyChooseUsItemSerializer, ProcessStepSerializer, MaintenancePlanSerializer,
    TestimonialSerializer, GalleryImageSerializer, FAQItemSerializer,
    ContactSubmissionSerializer,
)


class SiteSettingsView(generics.RetrieveAPIView):
    serializer_class = SiteSettingsSerializer

    def get_object(self):
        obj, _ = SiteSettings.objects.get_or_create(pk=1)
        return obj


class HeroSectionView(generics.RetrieveAPIView):
    serializer_class = HeroSectionSerializer

    def get_object(self):
        obj, _ = HeroSection.objects.get_or_create(pk=1)
        return obj


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer


class WhyChooseUsViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = WhyChooseUsItem.objects.filter(is_active=True)
    serializer_class = WhyChooseUsItemSerializer


class ProcessStepViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ProcessStep.objects.filter(is_active=True)
    serializer_class = ProcessStepSerializer


class MaintenancePlanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = MaintenancePlan.objects.filter(is_active=True)
    serializer_class = MaintenancePlanSerializer


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Testimonial.objects.filter(is_active=True)
    serializer_class = TestimonialSerializer


class GalleryImageViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = GalleryImage.objects.filter(is_active=True)
    serializer_class = GalleryImageSerializer


class FAQItemViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = FAQItem.objects.filter(is_active=True)
    serializer_class = FAQItemSerializer


class ContactThrottle(AnonRateThrottle):
    rate = "10/hour"


class ContactSubmissionCreateView(generics.CreateAPIView):
    queryset = ContactSubmission.objects.all()
    serializer_class = ContactSubmissionSerializer
    throttle_classes = [ContactThrottle]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"success": True, "message": "Thank you! We'll get back to you shortly."}, status=status.HTTP_201_CREATED)
