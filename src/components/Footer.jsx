import React from 'react';
import { NAV_LINKS, RESTAURANT_CONFIG } from '../data/restaurantConfig';
import { BrandEmblem } from './Icons';
import { useLanguage } from '../context/LanguageContext';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { t, isRtl } = useLanguage();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a0907] border-t border-[#d4af6a]/15 pt-14 pb-20 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#f5ecda]/8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <BrandEmblem className="w-10 h-10" />
              <div>
                <p dir="ltr" className="font-brand text-2xl font-bold text-[#f5ecda] tracking-wide">
                  {RESTAURANT_CONFIG.name}
                </p>
                <p className="text-xs text-[#d4af6a]">{t.brandSubtitle}</p>
              </div>
            </div>
            <p className="text-sm text-[#c2b7a3] leading-relaxed max-w-sm">
              {t.hero.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xl font-bold text-[#f5ecda] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-[#c2b7a3] hover:text-[#d4af6a] transition-colors"
                  >
                    {t.nav[link.id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-bold text-[#f5ecda] mb-4">
              {t.footer.quickContact}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#c2b7a3]">
              <li>{t.contact.addressValue}</li>
              <li dir="ltr" className={`text-[#e7cb92] ${isRtl ? 'text-right' : 'text-left'}`}>
                {RESTAURANT_CONFIG.phoneDisplay}
              </li>
              <li>{t.contact.hoursValue}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8e8372]">
          <p>
            © {CURRENT_YEAR} {RESTAURANT_CONFIG.name}. {t.footer.rights}
          </p>
          <p>{t.footer.templateNote}</p>
        </div>
      </div>
    </footer>
  );
}
