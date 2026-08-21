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
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink">
      <div className="absolute inset-0">
        {hero.background_video ? (
          <video
            src={hero.background_video}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-70"
          />
        ) : hero.background_image ? (
          <img
            src={hero.background_image}
            alt="Freshly groomed dog"
            className="w-full h-full object-cover opacity-70"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-surface to-ink" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/15 to-transparent" />
      </div>

      <div className="container-px mx-auto max-w-6xl relative text-center py-40">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.35em] uppercase text-cream/80"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 font-display italic font-normal leading-[1.05] text-cream text-5xl md:text-7xl lg:text-8xl"
        >
          {hero.heading}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 text-sm sm:text-base xl:text-lg text-cream/80 max-w-2xl xl:max-w-none mx-auto xl:whitespace-nowrap"
        >
          {hero.subheading}
        </motion.p>

        {hero.primary_button_text && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10"
          >
            <a
              href={hero.primary_button_link || '#book'}
              className="inline-block px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold shadow-float hover:bg-primary-deep hover:scale-105 transition-all duration-200"
            >
              {hero.primary_button_text}
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
