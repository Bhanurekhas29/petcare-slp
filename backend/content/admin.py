from django.contrib import admin
from .models import (
    SiteSettings, HeroSection, TreatmentTier, ProcessStep, WhyUsPoint,
    Transformation, TeamMember, Product, Testimonial, GalleryImage,
    FAQItem, CTASection, ContactMessage,
)


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(HeroSection)
class HeroSectionAdmin(admin.ModelAdmin):
    list_display = ('heading', 'is_active')


@admin.register(TreatmentTier)
class TreatmentTierAdmin(admin.ModelAdmin):
    list_display = ('number', 'title', 'price', 'order', 'is_active')
    list_editable = ('order', 'is_active')


@admin.register(ProcessStep)
class ProcessStepAdmin(admin.ModelAdmin):
    list_display = ('step_number', 'title', 'order')
    list_editable = ('order',)


@admin.register(WhyUsPoint)
class WhyUsPointAdmin(admin.ModelAdmin):
    list_display = ('title', 'order')
    list_editable = ('order',)


@admin.register(Transformation)
class TransformationAdmin(admin.ModelAdmin):
    list_display = ('pet_name', 'author_name', 'order', 'is_active')
    list_editable = ('order', 'is_active')


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ('name', 'credentials', 'specialty', 'order', 'is_active')
    list_editable = ('order', 'is_active')


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'ingredient_line', 'order', 'is_active')
    list_editable = ('order', 'is_active')


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('author_name', 'pet_name', 'rating', 'order', 'is_active')
    list_editable = ('order', 'is_active')


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ('caption', 'order', 'is_active')
    list_editable = ('order', 'is_active')


@admin.register(FAQItem)
class FAQItemAdmin(admin.ModelAdmin):
    list_display = ('question', 'order', 'is_active')
    list_editable = ('order', 'is_active')


@admin.register(CTASection)
class CTASectionAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not CTASection.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'created_at', 'is_read')
    list_editable = ('is_read',)
    list_filter = ('is_read', 'created_at')
    readonly_fields = ('name', 'email', 'phone', 'message', 'created_at')

    def has_add_permission(self, request):
        return False
