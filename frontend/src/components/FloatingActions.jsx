import { Phone } from "lucide-react";

function WhatsAppGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M17.47 14.38c-.29-.15-1.71-.84-1.98-.94-.27-.1-.46-.15-.66.15-.2.29-.76.94-.93 1.13-.17.2-.34.22-.63.07-.29-.15-1.22-.45-2.33-1.43-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.58-.9-2.17-.24-.57-.48-.49-.66-.5h-.56c-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.43s1.05 2.82 1.19 3.01c.15.2 2.06 3.15 5 4.41.7.3 1.24.48 1.67.62.7.22 1.34.19 1.84.12.56-.08 1.71-.7 1.95-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34z"/>
      <path d="M12.02 2C6.5 2 2.03 6.48 2.03 12c0 1.87.51 3.62 1.4 5.12L2 22l5.02-1.4A9.95 9.95 0 0 0 12.02 22C17.53 22 22 17.52 22 12S17.53 2 12.02 2zm0 18.15c-1.7 0-3.28-.5-4.6-1.36l-.33-.2-3.05.86.82-3.03-.21-.32a8.13 8.13 0 0 1-1.28-4.1c0-4.5 3.66-8.15 8.16-8.15 4.49 0 8.15 3.65 8.15 8.15 0 4.5-3.66 8.15-8.16 8.15z"/>
    </svg>
  );
}

export default function FloatingActions({ siteSettings }) {
  const whatsapp = siteSettings?.whatsapp_number;
  const phone = siteSettings?.phone;

  if (!whatsapp && !phone) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {whatsapp && (
        <a
          href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative w-14 h-14 rounded-full flex items-center justify-center text-white shadow-[0_10px_24px_-6px_rgba(37,211,102,0.55)] transition-transform duration-300 hover:scale-110"
          style={{ backgroundColor: "#25D366" }}
        >
          <WhatsAppGlyph className="w-7 h-7" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-ink text-white text-xs font-medium px-2.5 py-1.5 opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
            Chat on WhatsApp
          </span>
        </a>
      )}
      {phone && (
        <a
          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
          aria-label="Call us"
          className="group relative w-14 h-14 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center text-white shadow-[0_10px_24px_-6px_rgba(242,121,42,0.55)] transition-all duration-300 hover:scale-110"
        >
          <Phone className="w-6 h-6" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-ink text-white text-xs font-medium px-2.5 py-1.5 opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
            Call us
          </span>
        </a>
      )}
    </div>
  );
}
