import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Team', href: '#groomers' },
  { label: 'Products', href: '#products' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Gallery', href: '#gallery' },
];

export default function Header({ siteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container-px mx-auto flex items-center justify-between max-w-7xl">
        <a
          href="#home"
          className={`font-display italic text-xl font-semibold transition-colors duration-300 ${
            scrolled ? 'text-ink' : 'text-cream'
          }`}
        >
          {siteSettings?.site_name || 'Puff & Paws'}.
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-semibold tracking-widest uppercase transition-colors duration-300 relative group ${
                scrolled ? 'text-foreground/70 hover:text-primary' : 'text-cream/85 hover:text-cream'
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#book"
            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-deep hover:scale-105 transition-all duration-200 shadow-soft"
          >
            Book Appointment
          </a>
        </div>

        <button
          className={`md:hidden p-2 transition-colors duration-300 ${scrolled ? 'text-foreground' : 'text-cream'}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-card shadow-lg mt-2 py-4 px-5 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-foreground/80 font-medium text-sm uppercase tracking-widest"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setMenuOpen(false)}
            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold text-center"
          >
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
}
