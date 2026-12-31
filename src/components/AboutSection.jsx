import React from 'react';
import { Leaf, Flame, Sparkles, HeartHandshake } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import { SectionOrnament } from './Icons';
import { useLanguage } from '../context/LanguageContext';

const PILLAR_ICONS = [Leaf, Flame, Sparkles, HeartHandshake];

export default function AboutSection() {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#12100d] border-y border-[#f5ecda]/6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* جانب الصور */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#d4af6a]/20 shadow-2xl shadow-black/50 aspect-[4/3]">
              <img
                src="./images/interior-dining.jpg"
                alt={t.about.interiorAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/55 via-transparent to-transparent" />
            </div>

            <div
              className={`hidden sm:block absolute -bottom-8 w-52 md:w-60 rounded-2xl overflow-hidden border-2 border-[#d4af6a]/35 shadow-2xl shadow-black/70 aspect-[4/3] ${
                isRtl ? '-left-6' : '-right-6'
              }`}
            >
              <img
                src="./images/exterior-facade.jpg"
                alt={t.about.exteriorAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className={`mt-6 sm:mt-0 sm:absolute sm:top-5 px-5 py-3 rounded-2xl bg-[#0d0c0a]/85 backdrop-blur-md border border-[#d4af6a]/30 inline-block ${
                isRtl ? 'sm:right-5' : 'sm:left-5'
              }`}
            >
              <p className="font-display text-lg font-bold text-[#d4af6a]">{t.about.badgeTitle}</p>
              <p className="text-xs text-[#c2b7a3]">{t.about.badgeSubtitle}</p>
            </div>
          </div>

          {/* جانب القصة والقيم */}
          <div className={`lg:col-span-6 ${isRtl ? 'lg:pr-4' : 'lg:pl-4'}`}>
            <p className="text-[#d4af6a] text-sm font-semibold tracking-wider mb-2">
              {t.about.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5ecda] leading-snug">
              {t.about.heading}
            </h2>
            <div className="flex items-center gap-3 my-5" aria-hidden="true">
              <span
                className={`h-px w-16 ${
                  isRtl
                    ? 'bg-gradient-to-l from-[#d4af6a]/80 to-transparent'
                    : 'bg-gradient-to-r from-[#d4af6a]/80 to-transparent'
                }`}
              />
              <span className="w-2 h-2 rotate-45 border border-[#d4af6a]/80 bg-[#d4af6a]/20" />
            </div>

            <p className="text-[#d9cebc] text-base sm:text-lg leading-relaxed mb-4">
              {t.about.p1Prefix ? `${t.about.p1Prefix} ` : ''}
              <strong dir="ltr" className="font-brand text-[#f5ecda] font-bold">
                {RESTAURANT_CONFIG.name}
              </strong>
              {t.about.p1Body}
            </p>
            <p className="text-[#c2b7a3] text-base leading-relaxed mb-8">{t.about.p2}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.about.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl bg-[#151310] border border-[#f5ecda]/8 hover:border-[#d4af6a]/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-xl bg-[#d4af6a]/12 border border-[#d4af6a]/25 flex items-center justify-center text-[#d4af6a] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#f5ecda]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#c2b7a3] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 sm:mt-20">
          <SectionOrnament />
        </div>
      </div>
    </section>
  );
}
