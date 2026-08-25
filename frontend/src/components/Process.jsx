import { motion } from 'framer-motion';
import Reveal from './Reveal';

export default function Process({ steps }) {
  if (!steps?.length) return null;

  return (
    <section id="process" className="py-6 md:py-8 bg-background">
      <div className="container-px mx-auto max-w-5xl">
        <Reveal className="text-center mb-16">
          <p className="text-sm sm:text-base font-semibold tracking-[0.25em] uppercase text-primary">Methodology</p>
        </Reveal>

        <div className="space-y-6 md:space-y-8">
          {steps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.1}>
              <div className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, rotate: i % 2 === 0 ? -8 : 8, scale: 0.9 }}
                  whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                  whileHover={{ rotate: i % 2 === 0 ? -2 : 2 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="aspect-video rounded-2xl overflow-hidden bg-black/5 shadow-soft"
                >
                  {step.video ? (
                    <video src={step.video} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                  ) : step.image ? (
                    <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-foreground/40 text-sm">
                      Add a process video or image from the admin
                    </div>
                  )}
                </motion.div>
                <div>
                  <span className="text-sm sm:text-base font-semibold tracking-[0.25em] uppercase text-primary">STEP {String(step.step_number).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-display text-3xl md:text-4xl text-foreground">{step.title}</h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
