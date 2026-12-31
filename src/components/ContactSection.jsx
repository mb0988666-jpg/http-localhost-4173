import React from 'react';
import { MapPin, Phone, Clock, ExternalLink, Map } from 'lucide-react';
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from '../data/restaurantConfig';
import { SectionOrnament, WhatsAppIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

function InstagramGlyph({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

export default function ContactSection() {
  const { t } = useLanguage();
  const cleanPhoneHref = RESTAURANT_CONFIG.phoneDisplay.replace(/[^\d+]/g, '');
  const generalWhatsAppUrl = buildWhatsAppUrl(
    t.contact.whatsappMessage(RESTAURANT_CONFIG.name)
  );

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#12100d] border-t border-[#f5ecda]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[#d4af6a] text-sm font-semibold tracking-wider mb-2">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5ecda]">
            {t.contact.heading}
          </h2>
          <SectionOrnament />
          <p className="text-[#c2b7a3] text-base leading-relaxed mt-3">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-[#151310] rounded-3xl border border-[#f5ecda]/10 p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-black/30">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#d4af6a]/12 border border-[#d4af6a]/25 flex items-center justify-center text-[#d4af6a] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#f5ecda] mb-1">
                    {t.contact.addressTitle}
                  </h3>
                  <p className="text-sm text-[#c2b7a3] leading-relaxed">
                    {t.contact.addressValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#d4af6a]/12 border border-[#d4af6a]/25 flex items-center justify-center text-[#d4af6a] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#f5ecda] mb-1">
                    {t.contact.phoneTitle}
                  </h3>
                  <a
                    href={`tel:${cleanPhoneHref}`}
                    dir="ltr"
                    className="inline-block text-sm text-[#e7cb92] hover:underline font-medium"
                  >
                    {RESTAURANT_CONFIG.phoneDisplay}
                  </a>
                  <p className="text-[11px] text-[#8e8372] mt-0.5">{t.contact.phoneNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#d4af6a]/12 border border-[#d4af6a]/25 flex items-center justify-center text-[#d4af6a] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#f5ecda] mb-1">
                    {t.contact.hoursTitle}
                  </h3>
                  <p className="text-sm text-[#c2b7a3] leading-relaxed">
                    {t.contact.hoursValue}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  id="contact-whatsapp-btn"
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#2ee071] text-[#082412] font-extrabold text-sm sm:text-base transition-all shadow-lg shadow-[#25D366]/15"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#f5ecda]/10 flex items-center justify-between gap-4">
              <span className="text-sm text-[#c2b7a3] font-medium">{t.contact.followUs}</span>
              <div className="flex items-center gap-3">
                <a
                  href={RESTAURANT_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-[#1e1a15] border border-[#f5ecda]/12 hover:border-[#d4af6a] text-[#f5ecda] hover:text-[#d4af6a] flex items-center justify-center transition-colors"
                >
                  <InstagramGlyph className="w-5 h-5" />
                </a>
                <a
                  href={RESTAURANT_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full bg-[#1e1a15] border border-[#f5ecda]/12 hover:border-[#d4af6a] text-[#f5ecda] hover:text-[#d4af6a] flex items-center justify-center transition-colors"
                >
                  <FacebookGlyph className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#f5ecda]/10 bg-[#151310] min-h-[360px] flex flex-col shadow-xl shadow-black/30">
            {RESTAURANT_CONFIG.googleMapsEmbedUrl ? (
              <iframe
                title={`Google Maps — ${RESTAURANT_CONFIG.name}`}
                src={RESTAURANT_CONFIG.googleMapsEmbedUrl}
                className="w-full h-full min-h-[360px] border-0 grayscale contrast-110 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="relative flex-1 flex flex-col items-center justify-center text-center p-8 sm:p-10 bg-gradient-to-br from-[#191611] via-[#151310] to-[#0f0e0b]">
                <div className="w-16 h-16 rounded-2xl bg-[#d4af6a]/12 border border-[#d4af6a]/30 flex items-center justify-center text-[#d4af6a] mb-5">
                  <Map className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f5ecda] mb-2">
                  {t.contact.mapPlaceholderTitle}
                </h3>
                <p className="text-sm text-[#c2b7a3] max-w-md leading-relaxed mb-6">
                  {t.contact.mapPlaceholderDesc}
                </p>
                <a
                  href={RESTAURANT_CONFIG.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#d4af6a] hover:bg-[#e7cb92] text-[#0d0c0a] font-bold text-sm transition-colors"
                >
                  <span>{t.contact.mapBtn}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
