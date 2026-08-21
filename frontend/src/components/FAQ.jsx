import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';

export default function FAQ({ faqs }) {
  const [openId, setOpenId] = useState(null);
  if (!faqs?.length) return null;

  return (
    <section className="py-6 md:py-8 bg-background">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-display italic text-foreground">Common Curiosities.</h2>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openId === faq.id;
            return (
              <Reveal key={faq.id} delay={i * 0.05} y={12}>
                <div className="rounded-[1.25rem] border border-border overflow-hidden">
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
                      <p className="px-6 pb-4 text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
