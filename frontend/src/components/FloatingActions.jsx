import { MessageCircle } from 'lucide-react';

export default function FloatingActions({ siteSettings }) {
  if (!siteSettings?.whatsapp_number) return null;

  return (
    <a
      href={`https://wa.me/${siteSettings.whatsapp_number.replace(/\D/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-brand-navy text-brand-yellow flex items-center justify-center shadow-float hover:scale-110 hover:-rotate-6 transition-all duration-300"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
