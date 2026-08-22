import { useEffect, useState } from "react";
import { Menu, X, Snowflake } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header({ siteSettings }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.href.slice(1))).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-sky-500 shadow-md">
      <div className="w-full px-5 sm:px-10 py-3.5 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="w-[38px] h-[38px] rounded-xl bg-white shadow-lg shadow-black/10 flex items-center justify-center shrink-0">
            <Snowflake size={20} className="text-sky-500" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-bold text-lg tracking-[-0.01em] text-white">
              {siteSettings?.site_name || "CoolBreeze"}
            </span>
            <span className="text-[0.66rem] font-medium tracking-[0.14em] uppercase text-white/65">
              {siteSettings?.site_tagline || "AC Services"}
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-sm font-semibold py-1 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-white after:transition-all after:duration-300 ${
                  isActive ? "after:w-full text-white" : "after:w-0 hover:after:w-full text-white/75 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="shine hidden lg:inline-flex items-center bg-white hover:bg-sky-50 text-sky-500 text-sm font-bold px-5 py-2.5 rounded-full transition-colors"
        >
          Get Started
        </a>

        <button
          className="lg:hidden text-white"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <nav
        className={`lg:hidden overflow-hidden transition-all duration-400 ease-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-sky-500 border-t border-white/10 px-5 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-semibold ${
                activeHref === link.href ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 text-center bg-white text-sky-500 text-sm font-bold px-5 py-2.5 rounded-full"
          >
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
}
