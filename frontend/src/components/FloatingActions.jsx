<<<<<<< HEAD
export default function FloatingActions({ siteSettings }) {
  if (!siteSettings?.whatsapp_number) return null;

  return (
    <a
      href={`https://wa.me/${siteSettings.whatsapp_number.replace(/\D/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-float hover:scale-110 hover:-rotate-6 transition-all duration-300"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.31.646 4.47 1.766 6.31L4 29l7.86-1.723A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10a9.94 9.94 0 0 1-5.06-1.377l-.362-.213-4.65 1.02 1.017-4.53-.238-.373A9.94 9.94 0 0 1 6.004 15c0-5.523 4.477-10 10-10Zm-4.688 5.098c-.207 0-.541.078-.826.393-.284.315-1.082 1.058-1.082 2.578 0 1.52 1.107 2.99 1.26 3.196.153.207 2.153 3.4 5.31 4.63 2.628 1.023 3.163.82 3.734.768.57-.05 1.84-.752 2.1-1.478.26-.727.26-1.35.183-1.478-.077-.128-.284-.207-.593-.362-.309-.153-1.84-.907-2.126-1.011-.284-.104-.492-.153-.699.153-.207.309-.799 1.011-.98 1.218-.18.207-.362.233-.67.078-.31-.155-1.31-.483-2.495-1.54-.923-.822-1.545-1.836-1.727-2.145-.18-.31-.02-.477.136-.63.14-.14.31-.362.465-.543.155-.181.207-.31.31-.517.104-.207.052-.388-.026-.543-.078-.155-.7-1.68-.958-2.303-.253-.607-.51-.525-.7-.535a13 13 0 0 0-.594-.014Z" />
      </svg>
    </a>
=======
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
          className="group relative w-14 h-14 rounded-full bg-sky-500 hover:bg-[#005f5f] flex items-center justify-center text-white shadow-[0_10px_24px_-6px_rgba(0,121,121,0.45)] transition-all duration-300 hover:scale-110"
        >
          <Phone className="w-6 h-6" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-ink text-white text-xs font-medium px-2.5 py-1.5 opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
            Call us
          </span>
        </a>
      )}
    </div>
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
  );
}
