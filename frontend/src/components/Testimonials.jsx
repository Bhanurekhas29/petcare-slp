import { PawPrint } from 'lucide-react';
import Reveal from './Reveal';

export default function Testimonials({ testimonials }) {
  if (!testimonials?.length) return null;

  return (
    <section id="testimonials" className="py-6 md:py-8 bg-surface/40">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="text-center max-w-xl mx-auto mb-6">
          <p className="eyebrow">Client Love</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-display italic text-foreground">Happy Tails.</h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <div className="p-8 rounded-2xl bg-card border border-border h-full flex flex-col hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                <PawPrint className="w-6 h-6 text-primary/50" />
                <p className="mt-5 text-foreground/85 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 pt-4 border-t border-border">
                  {t.pet_name && <p className="font-display text-lg text-foreground">{t.pet_name}</p>}
                  <p className="text-xs font-semibold tracking-widest uppercase text-primary">{t.author_name}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
