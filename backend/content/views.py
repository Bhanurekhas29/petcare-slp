from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import generics
from .models import (
    SiteSettings, HeroSection, TreatmentTier, ProcessStep, WhyUsPoint,
    Transformation, TeamMember, Product, Testimonial, GalleryImage,
    FAQItem, CTASection,
)
from .serializers import (
    SiteSettingsSerializer, HeroSectionSerializer, TreatmentTierSerializer,
    ProcessStepSerializer, WhyUsPointSerializer, TransformationSerializer,
    TeamMemberSerializer, ProductSerializer, TestimonialSerializer,
    GalleryImageSerializer, FAQItemSerializer, CTASectionSerializer,
    ContactMessageSerializer,
)


@api_view(['GET'])
def page_content(request):
    """Single aggregated payload for the whole landing page."""
    hero = HeroSection.objects.filter(is_active=True).first()
    cta = CTASection.objects.filter(is_active=True).first()
    transformation = Transformation.objects.filter(is_active=True).first()
    try:
        settings_obj = SiteSettings.objects.get(pk=1)
        settings_data = SiteSettingsSerializer(settings_obj).data
    except SiteSettings.DoesNotExist:
        settings_data = None

    data = {
        'site_settings': settings_data,
        'hero': HeroSectionSerializer(hero).data if hero else None,
        'treatments': TreatmentTierSerializer(TreatmentTier.objects.filter(is_active=True), many=True).data,
        'process_steps': ProcessStepSerializer(ProcessStep.objects.all(), many=True).data,
        'why_us': WhyUsPointSerializer(WhyUsPoint.objects.all(), many=True).data,
        'transformation': TransformationSerializer(transformation).data if transformation else None,
        'team': TeamMemberSerializer(TeamMember.objects.filter(is_active=True), many=True).data,
        'products': ProductSerializer(Product.objects.filter(is_active=True), many=True).data,
        'testimonials': TestimonialSerializer(Testimonial.objects.filter(is_active=True), many=True).data,
        'gallery': GalleryImageSerializer(GalleryImage.objects.filter(is_active=True), many=True).data,
        'faqs': FAQItemSerializer(FAQItem.objects.filter(is_active=True), many=True).data,
        'cta': CTASectionSerializer(cta).data if cta else None,
    }
    return Response(data)


class ContactMessageCreateView(generics.CreateAPIView):
    serializer_class = ContactMessageSerializer
