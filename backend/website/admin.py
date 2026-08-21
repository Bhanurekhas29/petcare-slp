from django.contrib import admin
from django.utils.html import format_html
from .models import (
    SiteSettings, HeroSection, Service, WhyChooseUsItem,
    ProcessStep, MaintenancePlan, Testimonial, GalleryImage,
    FAQItem, ContactSubmission,
)


class SingletonAdmin(admin.ModelAdmin):
    """Prevents adding more than one row and blocks deletion for singleton settings models."""

    def has_add_permission(self, request):
        return not self.model.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(SiteSettings)
class SiteSettingsAdmin(SingletonAdmin):
    fieldsets = (
        ("Branding", {"fields": ("site_name", "site_tagline", "logo", "footer_about")}),
        ("Contact Info", {"fields": ("phone", "whatsapp_number", "email", "address", "working_hours")}),
        ("Social", {"fields": ("facebook_url", "instagram_url")}),
    )


@admin.register(HeroSection)
class HeroSectionAdmin(SingletonAdmin):
    fieldsets = (
        ("Content", {"fields": ("heading", "subheading", "background_image")}),
        ("Button", {"fields": ("button_text", "button_link")}),
        ("Status", {"fields": ("is_active",)}),
    )


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("thumb", "title", "illustration", "order", "is_active")
    list_editable = ("order", "is_active")
    search_fields = ("title",)

    def thumb(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="height:36px;border-radius:4px;" />', obj.image.url)
        return "—"
    thumb.short_description = "Photo"


@admin.register(WhyChooseUsItem)
class WhyChooseUsItemAdmin(admin.ModelAdmin):
    list_display = ("title", "icon", "order", "is_active")
    list_editable = ("order", "is_active")


@admin.register(ProcessStep)
class ProcessStepAdmin(admin.ModelAdmin):
    list_display = ("step_number", "title", "icon", "order", "is_active")
    list_editable = ("order", "is_active")


@admin.register(MaintenancePlan)
class MaintenancePlanAdmin(admin.ModelAdmin):
    list_display = ("name", "price", "period", "is_featured", "order", "is_active")
    list_editable = ("order", "is_active", "is_featured")


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("customer_name", "rating", "location", "order", "is_active")
    list_editable = ("order", "is_active")


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ("thumb", "caption", "is_large", "order", "is_active")
    list_editable = ("is_large", "order", "is_active")

    def thumb(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="height:40px;border-radius:4px;" />', obj.image.url)
        return "—"
    thumb.short_description = "Preview"


@admin.register(FAQItem)
class FAQItemAdmin(admin.ModelAdmin):
    list_display = ("question", "order", "is_active")
    list_editable = ("order", "is_active")


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "service_needed", "created_at", "is_resolved")
    list_editable = ("is_resolved",)
    list_filter = ("is_resolved", "created_at")
    search_fields = ("name", "phone", "email")
    readonly_fields = ("name", "phone", "email", "service_needed", "message", "created_at")

    def has_add_permission(self, request):
        return False
