import Reveal from "./Reveal";
import { ArrowRight, Wrench } from "lucide-react";
import { SERVICE_ILLUSTRATIONS, DiagnosticIllustration } from "./illustrations/ServiceIllustrations";

export default function Services({ services }) {
  if (!services?.length) return null;

  return (
    <section id="services" className="pt-6 pb-20 sm:pt-8 sm:pb-24" style={{ backgroundColor: "#FFE9AE" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[620px] mx-auto mb-8 text-center">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-sky-500">What We Offer</span>
            <h2 className="mt-2.5 font-display font-bold text-sky-500 text-[1.7rem] sm:text-[2.3rem]" style={{ textWrap: "balance" }}>
              Core Services
            </h2>
            <p className="mt-3.5 text-muted">
              From the first diagnostic to the final install, our certified technicians handle every job with the
              same upfront pricing and care.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 max-w-[1080px] mx-auto">
          {services.map((service, i) => {
            const Illustration = SERVICE_ILLUSTRATIONS[service.illustration] || DiagnosticIllustration;
            return (
              <Reveal key={service.id} delay={i * 80}>
                <div className="group relative h-full transition-transform duration-400 hover:-translate-y-2">
                  <div className="h-full bg-white rounded-[18px] overflow-hidden shadow-[0_4px_16px_-8px_rgba(20,41,59,0.12)] transition-shadow duration-400 group-hover:shadow-[0_24px_48px_-16px_rgba(20,41,59,0.22)]">
                    <div className="relative h-[170px] flex items-center justify-center overflow-hidden bg-[#f3f6f6]">
                      {service.image ? (
                        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                      ) : (
                        <Illustration className="w-[84%] h-[84%] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#FFDD9C]/35 via-transparent to-transparent" />
                    </div>
                    <div className="pt-8 pb-6 px-6">
                      <h3 className="font-display font-bold text-ink text-[1.15rem]">{service.title}</h3>
                      <p className="mt-3 text-muted text-[0.92rem] leading-relaxed">{service.description}</p>
                      <a
                        href="#contact"
                        className="shine mt-5 inline-flex items-center gap-1.5 bg-sky-500 hover:bg-[#005f5f] text-white font-bold text-[0.8rem] px-5 py-2.5 rounded-full transition-colors duration-300"
                      >
                        {service.link_text || "Learn More"}
                        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                  <span className="absolute top-[148px] left-5 z-10 w-11 h-11 rounded-xl bg-white border border-black/10 text-sky-500 shadow-[0_8px_18px_-4px_rgba(20,41,59,0.25)] flex items-center justify-center transition-transform duration-400 group-hover:rotate-6">
                    <Wrench size={20} />
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
