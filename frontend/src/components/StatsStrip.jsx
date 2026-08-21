import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const STATS = [
  { value: "10,000+", label: "Jobs Completed" },
  { value: "4.9★", label: "Average Rating" },
  { value: "24/7", label: "Emergency Support" },
  { value: "90-Day", label: "Warranty" },
];

const TYPE_SPEED_MS = 70;
const STAGGER_MS = 250;

function TypedValue({ text, start, delay = 0 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    setCount(0);
    let intervalId;
    const timeoutId = setTimeout(() => {
      let i = 0;
      intervalId = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(intervalId);
      }, TYPE_SPEED_MS);
    }, delay);
    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [start, text, delay]);

  return (
    <span>
      {text.slice(0, count)}
      <span className={`inline-block w-[2px] ml-0.5 h-[1em] align-middle bg-white ${start && count < text.length ? "animate-pulse-dot" : "opacity-0"}`} />
    </span>
  );
}

export default function StatsStrip() {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-orange-500 py-5 sm:py-6">
      <div ref={containerRef} className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap justify-center divide-x divide-white/25">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 90} className="reveal-zoom flex-1 min-w-[140px]">
              <div className="text-center px-4">
                <p className="font-display font-extrabold text-white text-[1.7rem] sm:text-[2rem] tracking-[-0.01em]">
                  <TypedValue text={stat.value} start={inView} delay={i * STAGGER_MS} />
                </p>
                <p className="mt-1 text-white/85 text-[0.78rem] uppercase tracking-[0.08em]">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
