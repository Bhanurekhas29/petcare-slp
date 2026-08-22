import { PawPrint } from 'lucide-react';
import Reveal from './Reveal';

export default function Products({ products }) {
  if (!products?.length) return null;

  return (
    <section id="products" className="py-6 md:py-8 bg-brand-navy">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="text-center max-w-xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-yellow">In-Salon &amp; Retail</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-display italic text-cream">Curated Products.</h2>
          <p className="mt-4 text-cream/70">
            Every formula is chosen for gentle efficacy — no sulfates, no synthetic dyes.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.1}>
              <div className="group text-center">
                <div className="aspect-square rounded-2xl bg-surface/60 overflow-hidden flex items-center justify-center">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <PawPrint className="w-10 h-10 text-primary/40" />
                  )}
                </div>
                <h3 className="mt-5 font-display text-lg text-cream">{product.name}</h3>
                {product.ingredient_line && (
                  <p className="mt-1 text-xs font-semibold tracking-widest uppercase text-brand-yellow">
                    {product.ingredient_line}
                  </p>
                )}
                <p className="mt-2 text-sm text-cream/70">{product.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
