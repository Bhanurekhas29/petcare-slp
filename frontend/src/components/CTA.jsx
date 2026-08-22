import Reveal from './Reveal';

export default function CTA({ cta, siteSettings }) {
  if (!cta) return null;

  return (
    <section className="py-10 bg-ink text-cream text-center">
      <div className="container-px mx-auto max-w-2xl">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-display italic">{cta.heading}</h2>
          {cta.subheading && <p className="mt-4 text-cream/70">{cta.subheading}</p>}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={cta.button_link || '#book'}
              className="inline-block px-8 py-3.5 rounded-full bg-surface/40 text-brand-navy font-semibold hover:bg-surface/60 hover:scale-105 hover:shadow-float transition-all duration-200"
            >
              {cta.button_text}
            </a>
            {cta.secondary_button_text && (
              <a
                href={
                  cta.secondary_button_link && cta.secondary_button_link !== '#'
                    ? cta.secondary_button_link
                    : siteSettings?.phone_number
                    ? `tel:${siteSettings.phone_number.replace(/\s+/g, '')}`
                    : '#'
                }
                className="inline-block px-8 py-3.5 rounded-full border border-cream/30 text-cream font-semibold hover:border-cream hover:scale-105 transition-all duration-200"
              >
                {cta.secondary_button_text}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
