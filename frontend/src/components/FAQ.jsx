<<<<<<< HEAD
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';

export default function FAQ({ faqs }) {
  const [openId, setOpenId] = useState(null);
  if (!faqs?.length) return null;

  return (
    <section className="py-6 md:py-8 bg-brand-navy">
      <div className="container-px mx-auto max-w-5xl">
        <Reveal className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-display italic text-cream">Common Curiosities.</h2>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openId === faq.id;
            return (
              <Reveal key={faq.id} delay={i * 0.05} y={12}>
                <div className="rounded-[1.25rem] bg-white overflow-hidden shadow-soft">
                  <button
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-medium text-foreground hover:bg-muted transition-colors"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                  >
                    {faq.question}
                    <ChevronDown
                      className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-4 text-sm text-foreground/70">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
=======
import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

export default function FAQ({ faqs }) {
  const [openId, setOpenId] = useState(faqs?.[0]?.id ?? null);

  if (!faqs?.length) return null;

  return (
    <section id="faq" className="py-12 sm:py-16" style={{ backgroundColor: "#FFE9AE" }}>
      <div className="max-w-[720px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-sky-500">Got Questions?</span>
            <h2 className="mt-2.5 font-display font-bold text-ink text-[1.7rem] sm:text-[2.3rem]" style={{ textWrap: "balance" }}>
              Frequently Asked Questions
            </h2>
            <p className="mt-3.5 text-muted">Can&apos;t find what you&apos;re looking for? Call us any time.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-col gap-3">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-[14px] overflow-hidden border transition-colors duration-300 ${
                    isOpen ? "bg-sky-100 border-sky-300" : "bg-white border-black/10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-[22px] py-[18px] text-left font-display font-semibold text-[0.96rem] text-ink"
                  >
                    {faq.question}
                    <span
                      className={`shrink-0 w-[26px] h-[26px] rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen ? "bg-sky-500 text-white rotate-45" : "bg-white border border-black/10 text-sky-500"
                      }`}
                    >
                      <Plus size={14} />
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-[22px] pb-5 text-muted text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
      </div>
    </section>
  );
}
