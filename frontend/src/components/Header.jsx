import { useEffect, useState } from "react";
import { Menu, X, Snowflake } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header({ siteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? "bg-sky-200/90 backdrop-blur-xl shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="w-full px-5 sm:px-10 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="w-[42px] h-[42px] rounded-xl bg-gradient-to-br from-orange-500 to-orange-400 shadow-lg shadow-orange-500/30 flex items-center justify-center shrink-0">
            <Snowflake size={22} className="text-white" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className={`font-display font-bold text-lg tracking-[-0.01em] ${scrolled ? "text-ink" : "text-white"}`}>
              {siteSettings?.site_name || "CoolBreeze"}
            </span>
            <span className={`text-[0.68rem] font-medium tracking-[0.14em] uppercase ${scrolled ? "text-muted" : "text-white/70"}`}>
              {siteSettings?.site_tagline || "AC Services"}
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-sm py-1 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-orange-500 after:transition-all after:duration-300 ${
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                } ${scrolled ? "font-medium" : "font-bold"} ${
                  isActive
                    ? scrolled
                      ? "text-ink"
                      : "text-white"
                    : scrolled
                    ? "text-muted hover:text-ink"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <button
          className={`lg:hidden ${scrolled ? "text-ink" : "text-white"}`}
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
        <div className="bg-sky-50/95 backdrop-blur-xl border-t border-ink/5 px-5 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium ${
                activeHref === link.href ? "text-orange-600 font-semibold" : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
