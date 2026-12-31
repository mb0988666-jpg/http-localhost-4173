import React from 'react';
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from '../data/restaurantConfig';
import { WhatsAppIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingWhatsApp() {
  const { t } = useLanguage();
  const url = buildWhatsAppUrl(t.floatingWa.message(RESTAURANT_CONFIG.name));

  return (
    <a
      id="floating-whatsapp-btn"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWa.aria}
      title={t.floatingWa.aria}
      className="fixed bottom-5 right-4 sm:right-5 z-30 group inline-flex items-center gap-2.5 p-3.5 sm:px-4 sm:py-3 rounded-full bg-[#25D366] hover:bg-[#2ee071] text-[#082412] shadow-2xl shadow-black/50 transition-all duration-300 hover:-translate-y-1"
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-extrabold">{t.floatingWa.label}</span>
    </a>
  );
}
