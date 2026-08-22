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
          )}
        </div>
      </div>
    </section>
  );
}
