import { motion } from 'framer-motion';

export default function Hero({ hero, siteSettings }) {
  if (!hero) return null;

  const eyebrow = [
    siteSettings?.est_year && `EST. ${siteSettings.est_year}`,
    siteSettings?.location_short,
  ]
    .filter(Boolean)
    .join(' / ');

  return (
    <section id="home" className="relative min-h-screen flex items-end justify-start overflow-hidden bg-ink">
      <div className="absolute inset-0">
        {hero.background_video ? (
          <video
            src={hero.background_video}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-90"
          />
        ) : hero.background_image ? (
          <img
            src={hero.background_image}
            alt="Freshly groomed dog"
            className="w-full h-full object-cover opacity-90"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-surface to-ink" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/25 to-transparent" />
      </div>

      <div className="container-px relative text-left pb-24 pt-32 max-w-xl">
        <div className="border-l-2 border-brand-yellow pl-6">
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[11px] font-semibold tracking-[0.4em] uppercase text-brand-yellow"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 font-display italic font-normal leading-[1.08] tracking-tight text-cream text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {hero.heading}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-sm sm:text-base text-cream/70 max-w-md leading-relaxed"
          >
            {hero.subheading}
          </motion.p>

          {hero.primary_button_text && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-9"
            >
              <a
                href={hero.primary_button_link || '#book'}
                className="inline-block px-8 py-3.5 rounded-full bg-brand-navy text-brand-yellow text-sm font-semibold tracking-wide border-2 border-brand-yellow shadow-float hover:bg-brand-navy/90 hover:scale-105 transition-all duration-200"
              >
                {hero.primary_button_text}
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
