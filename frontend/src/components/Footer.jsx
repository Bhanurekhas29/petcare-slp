import { Snowflake } from "lucide-react";

function FacebookGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path d="M13.5 21v-7.5H16l.5-3H13.5V8.5c0-.87.24-1.46 1.49-1.46H16.5V4.36c-.26-.04-1.16-.11-2.2-.11-2.18 0-3.67 1.33-3.67 3.77V10.5H8v3h2.63V21h2.87z" />
    </svg>
  );
}

function InstagramGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer({ siteSettings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sky-50 border-t border-ink/5 pt-10 pb-6 text-muted">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid sm:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2.5 text-ink font-display font-bold text-[1.1rem]">
            <span className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center shrink-0">
              <Snowflake size={18} className="text-white" />
            </span>
            {siteSettings?.site_name || "CoolBreeze"}
          </div>
          <p className="mt-3.5 text-sm leading-relaxed max-w-[280px]">
            {siteSettings?.footer_about ||
              "Fast, reliable, affordable AC installation, repair, and maintenance."}
          </p>
          <div className="flex gap-2.5 mt-4">
            {siteSettings?.facebook_url && (
              <a
                href={siteSettings.facebook_url}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-ink/10 flex items-center justify-center hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
              >
                <FacebookGlyph />
              </a>
            )}
            {siteSettings?.instagram_url && (
              <a
                href={siteSettings.instagram_url}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-ink/10 flex items-center justify-center hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
              >
                <InstagramGlyph />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-ink font-display font-semibold text-sm mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-2.5">
            <li><a href="#services" className="text-sm hover:text-orange-600 transition-colors">Services</a></li>
            <li><a href="#process" className="text-sm hover:text-orange-600 transition-colors">Process</a></li>
            <li><a href="#pricing" className="text-sm hover:text-orange-600 transition-colors">Pricing</a></li>
            <li><a href="#gallery" className="text-sm hover:text-orange-600 transition-colors">Gallery</a></li>
            <li><a href="#faq" className="text-sm hover:text-orange-600 transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-ink font-display font-semibold text-sm mb-4">Contact</h4>
          <ul className="flex flex-col gap-2.5">
            {siteSettings?.phone && <li className="text-sm">{siteSettings.phone}</li>}
            {siteSettings?.email && <li className="text-sm">{siteSettings.email}</li>}
            {siteSettings?.address && <li className="text-sm">{siteSettings.address}</li>}
            {siteSettings?.working_hours && <li className="text-sm">{siteSettings.working_hours}</li>}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-8 pt-5 border-t border-ink/5 text-center text-xs">
        © {year} {siteSettings?.site_name || "CoolBreeze"} AC Services. All rights reserved.
      </div>
    </footer>
  );
}
