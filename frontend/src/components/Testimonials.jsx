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
      </div>
    </section>
  );
}
