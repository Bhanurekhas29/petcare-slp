<<<<<<< HEAD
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
=======
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { getProcessIcon } from "../utils/icons";

const CYCLE_MS = 1600;

export default function Process({ steps }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleSteps = steps?.slice(0, 4) ?? [];

  useEffect(() => {
    if (!visibleSteps.length) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleSteps.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [visibleSteps.length]);

  if (!steps?.length) return null;

  return (
    <section id="process" className="bg-sky-500 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[620px] mx-auto mb-8 text-center">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-sky-200">Simple &amp; Fast</span>
            <h2 className="mt-2.5 font-display font-bold text-white text-[1.7rem] sm:text-[2.3rem]" style={{ textWrap: "balance" }}>
              How It Works
            </h2>
            <p className="mt-3.5 text-white/75">Four steps from booking to a cool, quiet room again.</p>
          </div>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 max-w-[1080px] mx-auto">
          <div
            className="hidden lg:block absolute top-[30px] left-[12.5%] right-[12.5%] border-t-2 border-dashed border-white/30"
            aria-hidden="true"
          />

          {visibleSteps.map((step, i) => {
            const Icon = getProcessIcon(step.icon);
            const isActive = i === activeIndex;
            return (
              <Reveal key={step.id} delay={i * 90} className="reveal-flip">
                <div className="group relative z-10 flex flex-col items-center text-center">
                  <div
                    className={`relative w-[60px] h-[60px] rounded-full flex items-center justify-center transition-all duration-500 group-hover:bg-ink group-hover:text-white group-hover:-translate-y-1.5 group-hover:scale-105 ${
                      isActive
                        ? "bg-ink text-white -translate-y-1.5 scale-105 shadow-[0_14px_28px_-8px_rgba(0,0,0,0.35)]"
                        : "bg-white text-ink shadow-[0_10px_24px_-10px_rgba(0,0,0,0.25)]"
                    }`}
                  >
                    <Icon size={26} />
                    <span className="absolute -top-1.5 -right-1.5 w-[22px] h-[22px] rounded-full bg-white text-sky-500 text-[0.68rem] font-bold flex items-center justify-center">
                      {step.step_number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-white/75 text-sm leading-relaxed max-w-[220px]">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
        </div>
      </div>
    </section>
  );
}
