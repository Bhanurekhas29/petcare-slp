import Reveal from "./Reveal";

export default function Hero({ hero }) {
  if (!hero) return null;

  return (
    <section
      id="home"
      className="relative flex items-end overflow-hidden"
      style={{ height: "min(88vh, 760px)", minHeight: "560px" }}
    >
      {hero.background_image ? (
        <img
          src={hero.background_image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 35%" }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-sky-300 via-sky-200 to-sky-400" />
      )}

      {/* Scrim concentrated behind the text (left + bottom) so the photo stays bright elsewhere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(20,41,59,0.65) 0%, rgba(20,41,59,0.4) 30%, rgba(20,41,59,0.08) 55%, transparent 75%), linear-gradient(to top, rgba(20,41,59,0.55) 0%, rgba(20,41,59,0.1) 40%, transparent 65%)",
        }}
      />

      <div className="relative z-10 w-full px-5 sm:px-10 pb-10 sm:pb-12">
        <div className="max-w-[620px]">
          <Reveal>
            <h1
              className="font-display font-bold text-orange-400 leading-[1.22] tracking-[-0.01em] text-[1.9rem] sm:text-[2.3rem] lg:text-[2.6rem]"
              style={{ textShadow: "0 2px 20px rgba(6,17,28,0.7), 0 1px 3px rgba(6,17,28,0.8)", textWrap: "balance" }}
            >
              {hero.heading}
              {hero.subheading && (
                <span className="block text-[0.92em] tracking-wide uppercase mt-0.5">{hero.subheading}</span>
              )}
            </h1>
          </Reveal>

          {hero.button_text && (
            <Reveal delay={250}>
              <div className="mt-7">
                <a
                  href={hero.button_link || "#contact"}
                  className="shine inline-flex items-center gap-2 bg-white text-ink font-bold text-[0.8rem] tracking-[0.06em] uppercase px-7 py-3.5 rounded-full shadow-[0_14px_28px_-10px_rgba(6,17,28,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-500 hover:text-white"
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
