from django.db import models


class SiteSettings(models.Model):
    """Global header/footer content. Singleton — only one row is used."""
    site_name = models.CharField(max_length=100, default="CoolBreeze")
    site_tagline = models.CharField(max_length=100, default="AC Services", blank=True)
    logo = models.ImageField(upload_to="site/", blank=True, null=True)
    footer_about = models.TextField(
        blank=True,
        default="Fast, reliable, affordable AC installation, repair, and maintenance.",
    )
    phone = models.CharField(max_length=30, blank=True)
    whatsapp_number = models.CharField(
        max_length=30, blank=True,
        help_text="Digits only with country code, e.g. 919876543210 — used for the floating WhatsApp button",
    )
    email = models.EmailField(blank=True)
    address = models.CharField(max_length=255, blank=True)
    working_hours = models.CharField(max_length=100, blank=True, default="Mon - Sun: 8:00 AM - 9:00 PM")
    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)

    class Meta:
        verbose_name = "Site Setting"
        verbose_name_plural = "Site Settings"

    def __str__(self):
        return self.site_name

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass


class HeroSection(models.Model):
    heading = models.CharField(max_length=200, default="CoolBreeze AC Services.")
    subheading = models.CharField(
        max_length=200, blank=True, default="Fast. Reliable. Affordable.",
        help_text="Second line, shown in uppercase below the heading",
    )
    background_image = models.ImageField(
        upload_to="hero/", blank=True, null=True,
        help_text="A living-room / AC-unit style photo works best",
    )
    button_text = models.CharField(max_length=50, default="Get a Free Quote")
    button_link = models.CharField(max_length=200, default="#contact")
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = "Hero Section"
        verbose_name_plural = "Hero Section"

    def __str__(self):
        return self.heading

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass


class Service(models.Model):
    ILLUSTRATION_CHOICES = [
        ("diagnostic", "Diagnostic & Repair (technician + tablet)"),
        ("maintenance", "Preventative Maintenance (checklist + wrench)"),
        ("installation", "System Installation (two technicians + unit)"),
    ]

    title = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    illustration = models.CharField(max_length=20, choices=ILLUSTRATION_CHOICES, default="diagnostic")
    image = models.ImageField(
        upload_to="services/", blank=True, null=True,
        help_text="Optional real photo — replaces the illustration on the card when set",
    )
    link_text = models.CharField(max_length=50, default="Learn More")
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class WhyChooseUsItem(models.Model):
    ICON_CHOICES = [
        ("certified", "Certified / Shield Check"),
        ("support", "24/7 Support / Clock"),
        ("pricing", "Upfront Pricing / Invoice"),
        ("warranty", "Warranty / Check Circle"),
        ("team", "Local Team / Users"),
        ("speed", "Same-Day / Bolt"),
    ]
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=20, choices=ICON_CHOICES, default="certified")
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Why Choose Us Item"
        verbose_name_plural = "Why Choose Us Items"

    def __str__(self):
        return self.title


class ProcessStep(models.Model):
    ICON_CHOICES = [
        ("book", "Book / Calendar"),
        ("arrive", "Arrive / Route"),
        ("diagnose", "Diagnose / Search"),
        ("complete", "Complete / Check"),
    ]
    step_number = models.PositiveIntegerField(default=1)
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=20, choices=ICON_CHOICES, default="book")
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.step_number}. {self.title}"


class MaintenancePlan(models.Model):
    name = models.CharField(max_length=50)
    description = models.CharField(max_length=150, blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    period = models.CharField(max_length=30, default="/ year")
    features = models.TextField(help_text="One feature per line")
    is_featured = models.BooleanField(default=False, help_text="Highlights this plan as 'Most Popular'")
    button_text = models.CharField(max_length=50, default="Choose Plan")
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Maintenance Plan"
        verbose_name_plural = "Maintenance Plans"

    def __str__(self):
        return self.name

    def feature_list(self):
        return [line.strip() for line in self.features.splitlines() if line.strip()]


class Testimonial(models.Model):
    customer_name = models.CharField(max_length=100)
    customer_photo = models.ImageField(upload_to="testimonials/", blank=True, null=True)
    rating = models.PositiveSmallIntegerField(default=5)
    review = models.TextField()
    location = models.CharField(max_length=100, blank=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.customer_name


class GalleryImage(models.Model):
    image = models.ImageField(upload_to="gallery/")
    caption = models.CharField(max_length=150, blank=True)
    is_large = models.BooleanField(default=False, help_text="Show as the large feature tile in the grid")
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.caption or f"Gallery Image {self.pk}"


class FAQItem(models.Model):
    question = models.CharField(max_length=255)
    answer = models.TextField()
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"

    def __str__(self):
        return self.question


class ContactSubmission(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=30)
    email = models.EmailField(blank=True)
    service_needed = models.CharField(max_length=100, blank=True)
    message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    is_resolved = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact Submission"
        verbose_name_plural = "Contact Submissions"

    def __str__(self):
        return f"{self.name} - {self.phone}"
