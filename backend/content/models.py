from django.db import models


class SiteSettings(models.Model):
    """Singleton: global site info used across the page (header, footer, floating icons)."""
    site_name = models.CharField(max_length=100, default='Vetri Pet Care')
    logo = models.ImageField(upload_to='site/', blank=True, null=True)
    tagline = models.CharField(max_length=200, blank=True, default='Artisan Dog Grooming Studio')

    est_year = models.CharField(max_length=10, blank=True, default='2024', help_text='Shown in hero eyebrow, e.g. 2024')
    location_short = models.CharField(max_length=50, blank=True, default='LONDON', help_text='Shown in hero eyebrow, e.g. LONDON')
    opening_hours = models.CharField(max_length=100, blank=True, default='TUE — SAT 09:00 - 18:00')

    phone_number = models.CharField(max_length=30, blank=True, help_text='Used for the floating call button, e.g. +1 555 123 4567')
    whatsapp_number = models.CharField(max_length=30, help_text='Digits only with country code, e.g. 15551234567')
    contact_email = models.EmailField(blank=True)
    address = models.CharField(max_length=255, blank=True, default='124 Baker St, London')

    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    instagram_handle = models.CharField(max_length=100, blank=True, default='@puffandpaws_salon')
    twitter_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)

    footer_text = models.CharField(max_length=255, blank=True, default='© P&P Studio')

    class Meta:
        verbose_name = 'Site Settings'
        verbose_name_plural = 'Site Settings'

    def __str__(self):
        return self.site_name

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass


class HeroSection(models.Model):
    heading = models.CharField(max_length=200, default='The art of the perfect fluff.')
    subheading = models.TextField(
        blank=True,
        default='A sensory-first grooming experience tailored for the modern canine. '
                'Where warm towels and master scissoring meet artisanal care.',
    )
    primary_button_text = models.CharField(max_length=50, default='Book Appointment')
    primary_button_link = models.CharField(max_length=200, default='#book')
    background_image = models.ImageField(upload_to='hero/', blank=True, null=True)
    background_video = models.FileField(upload_to='hero/videos/', blank=True, null=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = 'Hero Section'
        verbose_name_plural = 'Hero Section'

    def __str__(self):
        return self.heading


class TreatmentTier(models.Model):
    """Numbered hover-reveal pricing card, e.g. 01 The Signature Suds."""
    number = models.CharField(max_length=10, help_text='e.g. 01')
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    price_label = models.CharField(max_length=50, default='STARTING FROM')
    price = models.CharField(max_length=30, help_text='e.g. ₹65')
    image = models.ImageField(upload_to='treatments/', blank=True, null=True, help_text='Revealed on hover')
    button_text = models.CharField(max_length=50, default='Book Now')
    button_link = models.CharField(max_length=200, default='#book')
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Treatment Tier'
        verbose_name_plural = 'Treatments (Tailored Treatments)'

    def __str__(self):
        return f'{self.number} — {self.title}'


class ProcessStep(models.Model):
    """A step in the studio's grooming methodology."""
    step_number = models.PositiveIntegerField()
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    video = models.FileField(upload_to='process/videos/', blank=True, null=True)
    image = models.ImageField(upload_to='process/', blank=True, null=True, help_text='Fallback if no video')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']
        verbose_name = 'Process Step'
        verbose_name_plural = 'Process Steps (Methodology)'

    def __str__(self):
        return f'Step {self.step_number}. {self.title}'


class WhyUsPoint(models.Model):
    icon = models.CharField(max_length=50, blank=True, help_text='Lucide icon name, e.g. award, sparkles, tag, leaf')
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']
        verbose_name = 'Why Us Point'
        verbose_name_plural = 'Why Us Points'

    def __str__(self):
        return self.title


class Transformation(models.Model):
    """Before/after showcase with a pull quote."""
    quote = models.TextField()
    author_name = models.CharField(max_length=100)
    author_detail = models.CharField(max_length=150, blank=True, help_text='e.g. GOLDEN RETRIEVER MOM')
    pet_name = models.CharField(max_length=100, blank=True)
    before_image = models.ImageField(upload_to='transformations/', blank=True, null=True)
    after_image = models.ImageField(upload_to='transformations/', blank=True, null=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Transformation'
        verbose_name_plural = 'Transformations (Before & After)'

    def __str__(self):
        return f'{self.pet_name or self.author_name} transformation'


class TeamMember(models.Model):
    name = models.CharField(max_length=100)
    credentials = models.CharField(max_length=150, blank=True, help_text='e.g. Founder & Master Stylist')
    specialty = models.CharField(max_length=150, blank=True, help_text='e.g. Hand-scissored breed cuts')
    photo = models.ImageField(upload_to='team/', blank=True, null=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Team Member'
        verbose_name_plural = 'Team Members (Groomers)'

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=100)
    ingredient_line = models.CharField(max_length=150, blank=True, help_text='e.g. Colloidal oatmeal + lavender')
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='products/', blank=True, null=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Product'
        verbose_name_plural = 'Products'

    def __str__(self):
        return self.name


class Testimonial(models.Model):
    quote = models.TextField()
    pet_name = models.CharField(max_length=100, blank=True)
    author_name = models.CharField(max_length=100)
    author_detail = models.CharField(max_length=150, blank=True, help_text='e.g. HELENA V.')
    author_photo = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    rating = models.PositiveSmallIntegerField(default=5)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Testimonial'
        verbose_name_plural = 'Testimonials (Reviews)'

    def __str__(self):
        return f'{self.author_name} - {self.quote[:40]}'


class GalleryImage(models.Model):
    image = models.ImageField(upload_to='gallery/')
    caption = models.CharField(max_length=150, blank=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Gallery Image'
        verbose_name_plural = 'Gallery'

    def __str__(self):
        return self.caption or f'Gallery image {self.pk}'


class FAQItem(models.Model):
    question = models.CharField(max_length=255)
    answer = models.TextField()
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'FAQ Item'
        verbose_name_plural = 'FAQ Items (Common Curiosities)'

    def __str__(self):
        return self.question


class CTASection(models.Model):
    heading = models.CharField(max_length=200, default='Ready for the fluff?')
    subheading = models.TextField(blank=True)
    button_text = models.CharField(max_length=50, default='Book Online')
    button_link = models.CharField(max_length=200, default='#book')
    secondary_button_text = models.CharField(max_length=50, blank=True, default='Call Studio')
    secondary_button_link = models.CharField(max_length=200, blank=True, default='#')
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = 'CTA Section'
        verbose_name_plural = 'CTA Section'

    def __str__(self):
        return self.heading


class ContactMessage(models.Model):
    """Submissions from the site's booking/contact form."""
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Contact Message'
        verbose_name_plural = 'Contact Messages'

    def __str__(self):
        return f'{self.name} - {self.created_at:%Y-%m-%d}'
