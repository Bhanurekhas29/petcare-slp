import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

export default function FAQ({ faqs }) {
  const [openId, setOpenId] = useState(faqs?.[0]?.id ?? null);

  if (!faqs?.length) return null;

  return (
    <section id="faq" className="bg-white py-12 sm:py-16">
      <div className="max-w-[720px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-orange-600">Got Questions?</span>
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
                  className={`rounded-[14px] overflow-hidden transition-colors duration-300 ${isOpen ? "bg-sky-200" : "bg-sky-100"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-[22px] py-[18px] text-left font-display font-semibold text-[0.96rem] text-ink"
                  >
                    {faq.question}
                    <span
                      className={`shrink-0 w-[26px] h-[26px] rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen ? "bg-orange-500 text-white rotate-45" : "bg-white text-orange-600"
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
      </div>
    </section>
  );
}
