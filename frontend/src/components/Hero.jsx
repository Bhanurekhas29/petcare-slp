<<<<<<< HEAD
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
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/15 to-transparent" />
      </div>

      <div className="container-px relative text-left pb-24 pt-32 max-w-xl">
        <div className="border-l-2 border-brand-yellow pl-6">
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[11px] font-semibold tracking-[0.4em] uppercase text-cream"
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
                className="inline-block px-8 py-3.5 rounded-full bg-brand-navy text-cream text-sm font-semibold tracking-wide border-2 border-brand-yellow shadow-float hover:bg-brand-navy/90 hover:scale-105 transition-all duration-200"
              >
                {hero.primary_button_text}
              </a>
            </motion.div>
=======
import Reveal from "./Reveal";

export default function Hero({ hero }) {
  if (!hero) return null;

  return (
    <section
      id="home"
      className="relative flex items-end overflow-hidden"
      style={{ height: "min(82vh, 700px)", minHeight: "480px" }}
    >
      {hero.background_image ? (
        <img
          src={hero.background_image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 35%" }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-sky-300 via-sky-400 to-sky-500" />
      )}

      {/* Dark teal scrim, matching the brand color, concentrated behind the text */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(4,20,20,0.82) 0%, rgba(4,20,20,0.6) 32%, rgba(4,20,20,0.2) 58%, transparent 80%), linear-gradient(to top, rgba(4,20,20,0.5) 0%, rgba(4,20,20,0.1) 35%, transparent 60%)",
        }}
      />

      <div className="relative z-10 w-full px-5 sm:px-10 pb-10 sm:pb-14">
        <div className="max-w-[620px]">
          <Reveal>
            <h1
              className="font-display font-bold text-white leading-[1.15] tracking-[-0.01em] text-[2rem] sm:text-[2.6rem] lg:text-[3rem]"
              style={{ textWrap: "balance" }}
            >
              {hero.heading}
            </h1>
            {hero.subheading && (
              <p className="mt-4 text-white/85 text-base sm:text-lg max-w-[480px]">{hero.subheading}</p>
            )}
          </Reveal>

          {hero.button_text && (
            <Reveal delay={250}>
              <div className="mt-8">
                <a
                  href={hero.button_link || "#contact"}
                  className="shine inline-flex items-center gap-2 bg-sky-500 hover:bg-[#005f5f] text-white font-bold text-[0.85rem] px-7 py-3.5 rounded-full shadow-[0_14px_28px_-10px_rgba(0,121,121,0.55)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  {hero.button_text}
                </a>
              </div>
            </Reveal>
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
          )}
        </div>
      </div>
    </section>
  );
}
