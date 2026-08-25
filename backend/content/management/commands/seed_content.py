from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from content.models import (
    SiteSettings, HeroSection, TreatmentTier, ProcessStep, WhyUsPoint,
    Transformation, TeamMember, Product, Testimonial, GalleryImage,
    FAQItem, CTASection,
)


class Command(BaseCommand):
    help = 'Creates the default admin superuser and seeds initial landing page content.'

    def handle(self, *args, **options):
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@puffandpaws.com', 'admin12345')
            self.stdout.write(self.style.SUCCESS('Created superuser admin/admin12345'))
        else:
            self.stdout.write('Superuser admin already exists')

        SiteSettings.objects.update_or_create(pk=1, defaults=dict(
            site_name='Vetri Pet Care',
            tagline='Artisan Dog Grooming Studio',
            est_year='2024',
            location_short='LONDON',
            opening_hours='TUE — SAT 09:00 - 18:00',
            phone_number='+44 20 7946 0958',
            whatsapp_number='442079460958',
            contact_email='hello@puffandpaws.com',
            address='124 Baker St, London',
            instagram_handle='@puffandpaws_salon',
            footer_text='© P&P Studio',
        ))

        HeroSection.objects.get_or_create(
            heading='The art of the perfect fluff.',
            defaults=dict(
                subheading='A sensory-first grooming experience tailored for the modern canine. '
                            'Where warm towels and master scissoring meet artisanal care.',
                primary_button_text='Book Appointment',
                primary_button_link='#book',
            ),
        )

        if not TreatmentTier.objects.exists():
            TreatmentTier.objects.bulk_create([
                TreatmentTier(number='01', title='The Signature Suds', description='Double wash, blueberry facial, and a plush towel wrap.', price='₹65', button_text='See Full Specs', order=1),
                TreatmentTier(number='02', title='Sculpt & Snip', description='Bespoke hand-scissoring and precision styling for coat textures.', price='₹95', button_text='Book Stylist', order=2),
                TreatmentTier(number='03', title='The Royal Spa', description='Aromatherapy, paw soak, and therapeutic coat massage.', price='₹140', button_text='Request VIP', order=3),
            ])

        if not ProcessStep.objects.exists():
            ProcessStep.objects.bulk_create([
                ProcessStep(step_number=1, title='Initial Acclimatization.', description='We never rush. Every session begins with a ten-minute play period to build trust and lower cortisol levels.', order=1),
                ProcessStep(step_number=2, title='The Soft Snip.', description='Using artisanal Japanese shears, we hand-sculpt the coat to enhance your pet’s natural silhouette and comfort.', order=2),
            ])

        if not WhyUsPoint.objects.exists():
            WhyUsPoint.objects.bulk_create([
                WhyUsPoint(icon='award', title='Certified Master Groomers', description='Every stylist is hand-picked, insured, and trained in low-stress handling techniques.', order=1),
                WhyUsPoint(icon='volume-1', title='Calm, Scent-Controlled Studio', description='No kennel dryers, no crowded lobby. Just soft music, pheromone diffusers, and patience.', order=2),
                WhyUsPoint(icon='tag', title='Transparent, Flat Pricing', description='No hidden add-ons. You approve the plan before a single scissor is lifted.', order=3),
                WhyUsPoint(icon='leaf', title='Curated Clean Ingredients', description='We use only pH-balanced, cruelty-free formulas chosen by veterinary dermatologists.', order=4),
            ])

        if not Transformation.objects.exists():
            Transformation.objects.create(
                quote='I barely recognized Barnaby. He looked like a show dog, but more importantly, he was so relaxed!',
                author_name='Helena V.',
                author_detail='GOLDEN RETRIEVER MOM',
                pet_name='Barnaby',
                order=1,
            )

        if not TeamMember.objects.exists():
            TeamMember.objects.bulk_create([
                TeamMember(name='Mila Rossi', credentials='Founder & Master Stylist', specialty='Hand-scissored breed cuts', order=1),
                TeamMember(name='James Chen', credentials='Senior Groomer', specialty='Anxious & rescue dogs', order=2),
                TeamMember(name='Sofia Patel', credentials='Spa & Coat Specialist', specialty='Skin therapy & de-shedding', order=3),
            ])

        if not Product.objects.exists():
            Product.objects.bulk_create([
                Product(name='Soothing Oatmeal Shampoo', ingredient_line='Colloidal oatmeal + lavender', description='Calms itchy skin and leaves a soft, plush coat.', order=1),
                Product(name='Paw Rescue Balm', ingredient_line='Shea butter + beeswax', description='Heals cracked pads without a greasy residue.', order=2),
                Product(name='Silk Coat Conditioner', ingredient_line='Argan oil + hydrolyzed silk', description='Detangles long coats and restores natural shine.', order=3),
            ])

        if not Testimonial.objects.exists():
            Testimonial.objects.bulk_create([
                Testimonial(quote='Mila transformed our matted rescue into a cloud. He fell asleep during the blow-dry.', pet_name='Barnaby', author_name='Helena V.', order=1),
                Testimonial(quote='The calmest grooming experience Biscuit has ever had. No shaking, no hiding.', pet_name='Biscuit', author_name='Tom & Priya', order=2),
                Testimonial(quote='Finally, a studio that listens. They adjusted everything for Luna’s sensitive skin.', pet_name='Luna', author_name='Grace M.', order=3),
            ])

        if not GalleryImage.objects.exists():
            GalleryImage.objects.bulk_create([
                GalleryImage(caption='Studio life', order=1),
                GalleryImage(caption='Fresh cut', order=2),
                GalleryImage(caption='Spa day', order=3),
                GalleryImage(caption='Happy client', order=4),
            ])

        if not FAQItem.objects.exists():
            FAQItem.objects.bulk_create([
                FAQItem(question='How long does a session typically last?', answer='Most sessions run 60-90 minutes depending on coat length and temperament. We never rush a nervous pup.', order=1),
                FAQItem(question='Do you offer mobile services?', answer='Not yet — all treatments happen in our scent-controlled Baker St studio for the calmest experience.', order=2),
            ])

        CTASection.objects.get_or_create(
            heading='Ready for the fluff?',
            defaults=dict(button_text='Book Online', secondary_button_text='Call Studio'),
        )

        self.stdout.write(self.style.SUCCESS('Seed complete.'))
