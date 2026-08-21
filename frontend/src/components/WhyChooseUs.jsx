import Reveal from "./Reveal";
import { getWhyIcon } from "../utils/icons";

export default function WhyChooseUs({ items }) {
  if (!items?.length) return null;

  return (
    <section id="about" className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[620px] mx-auto mb-9 text-center">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-orange-600">Why Choose Us</span>
            <h2 className="mt-2.5 font-display font-bold text-ink text-[1.7rem] sm:text-[2.3rem]" style={{ textWrap: "balance" }}>
              The CoolBreeze Difference
            </h2>
            <p className="mt-3.5 text-muted">Six reasons homeowners across the city trust us with their comfort.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 max-w-[1080px] mx-auto">
          {items.map((item, i) => {
            const Icon = getWhyIcon(item.icon);
            return (
              <Reveal key={item.id} delay={(i % 3) * 90} className="reveal-flip">
                <div className="group relative h-full">
                  <div className="animate-badge-glow absolute -top-6 left-6 z-10 w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-orange-500 to-orange-400 text-white flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                    <Icon size={24} />
                  </div>
                  <div className="shine h-full bg-sky-100 border border-sky-200 rounded-2xl pt-10 pb-7 px-6 transition-all duration-300 group-hover:bg-white group-hover:border-orange-200 group-hover:shadow-[0_20px_44px_-18px_rgba(20,41,59,0.22)] group-hover:-translate-y-1.5">
                    <h3 className="font-display font-bold text-ink text-[1.05rem]">{item.title}</h3>
                    <p className="mt-2 text-muted text-[0.9rem] leading-relaxed">{item.description}</p>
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
