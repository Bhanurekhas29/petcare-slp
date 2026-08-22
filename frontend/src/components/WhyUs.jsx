import Reveal from './Reveal';
import Icon from './Icon';

export default function WhyUs({ points, siteSettings }) {
  if (!points?.length) return null;

  return (
    <section id="why-us" className="py-6 md:py-8 bg-brand-navy">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="text-center max-w-2xl mx-auto mb-6">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-yellow">The Difference</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-display italic text-cream">
            Why {siteSettings?.site_name || 'Puff & Paws'}?
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {points.map((point, i) => (
            <Reveal key={point.id} delay={i * 0.08}>
              <div className="flex gap-5 p-6 rounded-2xl bg-card border border-border hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                <span className="font-display text-3xl text-primary/40 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex items-center gap-2 text-primary">
                    <Icon name={point.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="mt-2 font-display text-lg text-foreground">{point.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{point.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
