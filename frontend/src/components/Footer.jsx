import { InstagramIcon, FacebookIcon, TwitterIcon, LinkedinIcon } from './SocialIcons';
import petLogo from '../assets/pet-logo.png';

export default function Footer({ siteSettings }) {
  if (!siteSettings) return null;

  const socials = [
    { url: siteSettings.facebook_url, Icon: FacebookIcon },
    { url: siteSettings.instagram_url, Icon: InstagramIcon },
    { url: siteSettings.twitter_url, Icon: TwitterIcon },
    { url: siteSettings.linkedin_url, Icon: LinkedinIcon },
  ].filter((s) => s.url);

  return (
    <footer className="bg-ink text-white py-14">
      <div className="container-px mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-cream/10">
          <a href="#home" className="flex items-center">
            <img
              src={petLogo}
              alt={siteSettings.site_name || 'Vetri Pet Care'}
              className="h-24 w-auto -my-4"
            />
          </a>
          {socials.length > 0 && (
            <div className="flex gap-3">
              {socials.map(({ url, Icon }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-cream/10 flex items-center justify-center hover:bg-primary hover:-translate-y-1 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs tracking-widest uppercase text-white">
          <span>{siteSettings.address}</span>
          <span>{siteSettings.opening_hours}</span>
          <span>{siteSettings.instagram_handle}</span>
          <span>{siteSettings.footer_text}</span>
        </div>
      </div>
    </footer>
  );
}
