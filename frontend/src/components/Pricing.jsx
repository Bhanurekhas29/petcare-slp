import Reveal from "./Reveal";
import { Check } from "lucide-react";

export default function Pricing({ plans }) {
  if (!plans?.length) return null;

  return (
    <section id="pricing" className="py-12 sm:py-16" style={{ backgroundColor: "#FFE9AE" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[620px] mx-auto mb-8 text-center">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-sky-500">Maintenance Plans</span>
            <h2 className="mt-2.5 font-display font-bold text-ink text-[1.7rem] sm:text-[2.3rem]" style={{ textWrap: "balance" }}>
              Protect Your Investment
            </h2>
            <p className="mt-3.5 text-muted">
              Annual plans that keep your system running efficiently and save you money on repairs.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[1000px] mx-auto items-stretch">
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 80}>
              <div
                className={`relative h-full flex flex-col rounded-[20px] px-7 pt-9 pb-8 transition-all duration-400 hover:-translate-y-1.5 ${
                  plan.is_featured
                    ? "bg-sky-500 shadow-[0_24px_52px_-16px_rgba(0,60,60,0.35)] scale-[1.045]"
                    : "bg-white border border-black/10 hover:shadow-[0_20px_44px_-18px_rgba(20,41,59,0.2)]"
                }`}
              >
                {plan.is_featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-sky-500 text-[0.68rem] font-bold tracking-[0.08em] uppercase px-4 py-1.5 rounded-full shadow-[0_8px_18px_-6px_rgba(0,60,60,0.35)]">
                    Most Popular
                  </span>
                )}
                <span className={`font-display font-bold text-[1.1rem] ${plan.is_featured ? "text-white" : "text-ink"}`}>
                  {plan.name}
                </span>
                <p className={`mt-1.5 text-sm ${plan.is_featured ? "text-white/70" : "text-muted"}`}>{plan.description}</p>
                <div className="flex items-baseline gap-1.5 mt-5 mb-6">
                  <span className={`font-display font-extrabold text-[2.4rem] tracking-[-0.02em] ${plan.is_featured ? "text-white" : "text-ink"}`}>
                    ${Number(plan.price).toFixed(0)}
                  </span>
                  <span className={`text-sm ${plan.is_featured ? "text-white/70" : "text-muted"}`}>{plan.period}</span>
                </div>
                <ul className="flex flex-col gap-3 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className={`flex items-start gap-2.5 text-[0.88rem] ${plan.is_featured ? "text-white/90" : "text-ink"}`}>
                      <Check size={16} className={`shrink-0 mt-0.5 ${plan.is_featured ? "text-white" : "text-sky-500"}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-7 text-center px-5 py-3 rounded-[10px] font-bold text-[0.85rem] tracking-[0.02em] border-[1.5px] transition-all duration-300 hover:-translate-y-0.5 ${
                    plan.is_featured
                      ? "border-white bg-white text-sky-500 hover:bg-sky-50 hover:border-sky-50"
                      : "border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white"
                  }`}
                >
                  {plan.button_text || "Choose Plan"}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
