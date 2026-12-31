import React from 'react';
import { ChevronDown, UtensilsCrossed, ShoppingBag } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import { SectionOrnament } from './Icons';
import { useLanguage } from '../context/LanguageContext';

export default function Hero({ onExploreMenu, onOrderNow }) {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#0d0c0a]"
    >
      {/* صورة الخلفية */}
      <div className="absolute inset-0">
        <img
          src={RESTAURANT_CONFIG.heroImage}
          alt={t.hero.heroAlt}
          className="w-full h-full object-cover object-center scale-[1.03] transition-transform duration-1000"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a] via-[#0d0c0a]/65 to-[#0d0c0a]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0c0a]/75 via-[#0d0c0a]/30 to-[#0d0c0a]/75" />
      </div>

      {/* محتوى الـ Hero */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
        <p className="animate-fade-in text-[#d4af6a] text-sm sm:text-base font-medium tracking-wider mb-3">
          <span dir="ltr" className="font-brand font-bold">{RESTAURANT_CONFIG.name}</span>
          {' — '}
          {t.brandSubtitle}
        </p>

        <SectionOrnament />

        <h1 className="animate-fade-up font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#f5ecda] leading-[1.25] mt-4 mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
          {t.hero.tagline}
        </h1>

        <p
          className="animate-fade-up text-[#e8decb]/90 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 font-normal"
          style={{ animationDelay: '0.12s' }}
        >
          {t.hero.description}
        </p>

        {/* أزرار الإجراء الرئيسية */}
        <div
          className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: '0.24s' }}
        >
          <button
            id="hero-explore-btn"
            type="button"
            onClick={onExploreMenu}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#d4af6a] hover:bg-[#e7cb92] text-[#0d0c0a] font-bold text-base transition-all duration-300 shadow-xl shadow-black/40 hover:-translate-y-0.5 cursor-pointer"
          >
            <UtensilsCrossed className="w-5 h-5" />
            <span>{t.hero.exploreMenu}</span>
          </button>

          <button
            id="hero-order-btn"
            type="button"
            onClick={onOrderNow}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-[#d4af6a]/65 bg-[#0d0c0a]/55 hover:bg-[#d4af6a]/15 text-[#f5ecda] font-bold text-base backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-[#d4af6a]" />
            <span>{t.hero.orderNow}</span>
          </button>
        </div>

        {/* مؤشرات سريعة */}
        <div
          className="animate-fade-up mt-14 pt-8 border-t border-[#f5ecda]/12 grid grid-cols-3 gap-4 max-w-xl mx-auto text-center"
          style={{ animationDelay: '0.35s' }}
        >
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-[#d4af6a]">{t.hero.stat1Value}</p>
            <p className="text-xs sm:text-sm text-[#c2b7a3] mt-0.5">{t.hero.stat1Label}</p>
          </div>
          <div className="border-x border-[#f5ecda]/12 px-2">
            <p className="font-display text-xl sm:text-2xl font-bold text-[#d4af6a]">{t.hero.stat2Value}</p>
            <p className="text-xs sm:text-sm text-[#c2b7a3] mt-0.5">{t.hero.stat2Label}</p>
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-[#d4af6a]">{t.hero.stat3Value}</p>
            <p className="text-xs sm:text-sm text-[#c2b7a3] mt-0.5">{t.hero.stat3Label}</p>
          </div>
        </div>
      </div>

      {/* مؤشر التمرير */}
      <button
        type="button"
        onClick={onExploreMenu}
        aria-label={t.hero.scrollAria}
        className="absolute bottom-6 inset-x-0 mx-auto w-10 h-10 rounded-full border border-[#d4af6a]/35 bg-[#0d0c0a]/50 flex items-center justify-center text-[#d4af6a] hover:border-[#d4af6a] transition-colors animate-float cursor-pointer"
      >
        <ChevronDown className="w-5 h-5" />
      </button>
    </section>
  );
}
