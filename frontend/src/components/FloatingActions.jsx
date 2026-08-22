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
  );
}
