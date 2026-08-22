import Reveal from './Reveal';

export default function Treatments({ treatments }) {
  if (!treatments?.length) return null;

  return (
    <section id="services" className="py-6 md:py-8 bg-surface/15">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="text-4xl md:text-5xl font-display italic text-foreground">Tailored Treatments.</h2>
          <p className="mt-4 text-muted-foreground">Hover to reveal our signature pricing tiers.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {treatments.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.1}>
              {/* flip card: group-hover rotates the inner card 180deg on the Y axis */}
              <div className="group h-96 [perspective:1500px]">
                <div className="relative h-full w-full duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* front face */}
                  <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden bg-surface/40 text-brand-navy shadow-soft">
                    {tier.image ? (
                      <img
                        src={tier.image}
                        alt={tier.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-surface/40" />
                    )}

                    <div className="relative h-full flex flex-col justify-between p-8">
                      <span className="font-display text-sm text-cream drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">{tier.number}</span>
                      <div>
                        <h3 className="font-display text-2xl text-cream drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">{tier.title}</h3>
                        <div className="mt-4">
                          <div className="text-[10px] tracking-widest uppercase text-cream drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">{tier.price_label}</div>
                          <div className="font-display text-3xl text-cream drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">{tier.price}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* back face: full detail, revealed by the flip */}
                  <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden shadow-soft">
                    {tier.image && (
                      <img
                        src={tier.image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="relative h-full flex flex-col justify-between p-8">
                      <span className="font-display text-sm text-cream drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">{tier.number}</span>
                      <div>
                        <h3 className="font-display text-2xl text-cream drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">{tier.title}</h3>
                        <p className="mt-3 text-sm text-cream/90 leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                          {tier.description}
                        </p>
                        <div className="mt-5 flex items-end justify-between">
                          <div>
                            <div className="text-[10px] tracking-widest uppercase text-cream/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">{tier.price_label}</div>
                            <div className="font-display text-3xl text-cream drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">{tier.price}</div>
                          </div>
                          <a
                            href={tier.button_link || '#book'}
                            className="text-xs font-semibold uppercase tracking-widest border-b border-cream text-cream hover:opacity-70 transition-opacity"
                          >
                            {tier.button_text}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
