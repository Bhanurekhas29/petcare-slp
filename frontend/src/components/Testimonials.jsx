<<<<<<< HEAD
import { useState } from 'react';
import { PawPrint, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal';

const PER_PAGE = 3;

export default function Testimonials({ testimonials }) {
  const [page, setPage] = useState(0);

  if (!testimonials?.length) return null;

  const pageCount = Math.ceil(testimonials.length / PER_PAGE);
  const current = testimonials.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const goPrev = () => setPage((p) => (p - 1 + pageCount) % pageCount);
  const goNext = () => setPage((p) => (p + 1) % pageCount);

  return (
    <section id="testimonials" className="py-6 md:py-8 bg-surface/15">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="text-center max-w-xl mx-auto mb-6">
          <p className="eyebrow">Client Love</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-display italic text-foreground">Happy Tails.</h2>
        </Reveal>

        <div className="relative flex items-center gap-3 md:gap-6">
          {pageCount > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonials"
              className="hidden sm:flex shrink-0 w-11 h-11 rounded-full border border-border items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="grid md:grid-cols-3 gap-6"
              >
                {current.map((t) => (
                  <div
                    key={t.id}
                    className="p-8 rounded-2xl bg-card border border-border h-full flex flex-col hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
                  >
                    <PawPrint className="w-6 h-6 text-primary/50" />
                    <p className="mt-5 text-foreground/85 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                    <div className="mt-6 pt-4 border-t border-border">
                      {t.pet_name && <p className="font-display text-lg text-foreground">{t.pet_name}</p>}
                      <p className="text-xs font-semibold tracking-widest uppercase text-primary">{t.author_name}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {pageCount > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonials"
              className="hidden sm:flex shrink-0 w-11 h-11 rounded-full border border-border items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {pageCount > 1 && (
          <div className="mt-6 flex sm:hidden items-center justify-center gap-4">
            <button type="button" onClick={goPrev} aria-label="Previous testimonials" className="w-10 h-10 rounded-full border border-border flex items-center justify-center">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: pageCount }).map((_, i) => (
                <span key={i} className={`w-2 h-2 rounded-full ${i === page ? 'bg-primary' : 'bg-primary/25'}`} />
              ))}
            </div>
            <button type="button" onClick={goNext} aria-label="Next testimonials" className="w-10 h-10 rounded-full border border-border flex items-center justify-center">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
=======
import Reveal from "./Reveal";
import { Star, Quote } from "lucide-react";

export default function Testimonials({ testimonials }) {
  if (!testimonials?.length) return null;

  return (
    <section id="testimonials" className="bg-sky-500 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[620px] mx-auto mb-8 text-center">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-sky-200">Testimonials</span>
            <h2 className="mt-2.5 font-display font-bold text-white text-[1.7rem] sm:text-[2.3rem]" style={{ textWrap: "balance" }}>
              What Our Customers Say
            </h2>
            <p className="mt-3.5 text-white/75">2,400+ reviews and a 4.9 average — here's a few in their own words.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[1080px] mx-auto">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 80}>
              <div className="h-full bg-white/10 backdrop-blur border border-white/15 rounded-[18px] p-7 transition-all duration-400 hover:-translate-y-1.5 hover:bg-white/15">
                <Quote className="text-white/70" size={26} />
                <div className="flex gap-0.5 mt-3">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={15} className="fill-white text-white" />
                  ))}
                </div>
                <p className="mt-3.5 text-white/90 text-[0.92rem] leading-relaxed">&quot;{t.review}&quot;</p>
                <div className="flex items-center gap-3 mt-5">
                  {t.customer_photo ? (
                    <img src={t.customer_photo} alt={t.customer_name} className="w-[42px] h-[42px] rounded-full object-cover" />
                  ) : (
                    <div className="w-[42px] h-[42px] rounded-full bg-white/15 text-white flex items-center justify-center font-bold">
                      {t.customer_name.charAt(0)}
                    </div>
                  )}
                  <div className="flex flex-col leading-tight">
                    <span className="font-bold text-white text-sm">{t.customer_name}</span>
                    {t.location && <span className="text-[0.76rem] text-white/60">{t.location}</span>}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
      </div>
    </section>
  );
}
