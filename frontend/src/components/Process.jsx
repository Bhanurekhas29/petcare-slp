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
    <section id="process" className="bg-sky-100 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[620px] mx-auto mb-8 text-center">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-orange-600">Simple &amp; Fast</span>
            <h2 className="mt-2.5 font-display font-bold text-ink text-[1.7rem] sm:text-[2.3rem]" style={{ textWrap: "balance" }}>
              How It Works
            </h2>
            <p className="mt-3.5 text-muted">Four steps from booking to a cool, quiet room again.</p>
          </div>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 max-w-[1080px] mx-auto">
          <div
            className="hidden lg:block absolute top-[30px] left-[12.5%] right-[12.5%] border-t-2 border-dashed border-orange-300"
            aria-hidden="true"
          />

          {visibleSteps.map((step, i) => {
            const Icon = getProcessIcon(step.icon);
            const isActive = i === activeIndex;
            return (
              <Reveal key={step.id} delay={i * 90} className="reveal-flip">
                <div className="group relative z-10 flex flex-col items-center text-center">
                  <div
                    className={`relative w-[60px] h-[60px] rounded-full flex items-center justify-center transition-all duration-500 group-hover:bg-orange-500 group-hover:text-white group-hover:-translate-y-1.5 group-hover:scale-105 ${
                      isActive
                        ? "bg-orange-500 text-white -translate-y-1.5 scale-105 shadow-[0_14px_28px_-8px_rgba(242,121,42,0.55)]"
                        : "bg-white text-ink shadow-[0_10px_24px_-10px_rgba(20,41,59,0.25)]"
                    }`}
                  >
                    <Icon size={26} />
                    <span className="absolute -top-1.5 -right-1.5 w-[22px] h-[22px] rounded-full bg-sky-500 text-white text-[0.68rem] font-bold flex items-center justify-center">
                      {step.step_number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display font-bold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-muted text-sm leading-relaxed max-w-[220px]">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
