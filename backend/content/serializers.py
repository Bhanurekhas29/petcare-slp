from rest_framework import serializers
from .models import (
    SiteSettings, HeroSection, TreatmentTier, ProcessStep, WhyUsPoint,
    Transformation, TeamMember, Product, Testimonial, GalleryImage,
    FAQItem, CTASection, ContactMessage,
)


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = '__all__'


class HeroSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroSection
        fields = '__all__'


class TreatmentTierSerializer(serializers.ModelSerializer):
    class Meta:
        model = TreatmentTier
        fields = ('id', 'number', 'title', 'description', 'price_label', 'price', 'image', 'button_text', 'button_link', 'order')


class ProcessStepSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProcessStep
        fields = ('id', 'step_number', 'title', 'description', 'video', 'image', 'order')


class WhyUsPointSerializer(serializers.ModelSerializer):
    class Meta:
        model = WhyUsPoint
        fields = ('id', 'icon', 'title', 'description', 'order')


class TransformationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transformation
        fields = ('id', 'quote', 'author_name', 'author_detail', 'pet_name', 'before_image', 'after_image', 'order')


class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = ('id', 'name', 'credentials', 'specialty', 'photo', 'order')


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ('id', 'name', 'ingredient_line', 'description', 'image', 'order')


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ('id', 'quote', 'pet_name', 'author_name', 'author_detail', 'author_photo', 'rating', 'order')


class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = ('id', 'image', 'caption', 'order')


class FAQItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQItem
        fields = ('id', 'question', 'answer', 'order')


class CTASectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CTASection
        fields = '__all__'


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ('name', 'email', 'phone', 'message')
