import Reveal from './Reveal';

export default function Transformation({ transformation }) {
  if (!transformation) return null;

  return (
    <section className="py-6 md:py-8 bg-surface/40 overflow-hidden">
      <div className="container-px mx-auto max-w-4xl text-center mb-8">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-display italic text-foreground">Transformative Care.</h2>
          <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            &ldquo;{transformation.quote}&rdquo;
          </p>
          <p className="mt-4 text-xs font-semibold tracking-widest uppercase text-primary">
            — {transformation.author_name}
            {transformation.author_detail ? `, ${transformation.author_detail}` : ''}
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="container-px mx-auto max-w-4xl grid grid-cols-2 gap-3 md:gap-6">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-ink/10 shadow-soft">
            {transformation.before_image ? (
              <img src={transformation.before_image} alt={`${transformation.pet_name} before`} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">Before photo</div>
            )}
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ink/70 text-cream text-xs font-semibold tracking-widest uppercase">
              Before
            </span>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-ink/10 shadow-soft">
            {transformation.after_image ? (
              <img src={transformation.after_image} alt={`${transformation.pet_name} after`} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">After photo</div>
            )}
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold tracking-widest uppercase">
              After
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
