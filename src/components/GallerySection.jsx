import React, { useState, useEffect, useMemo } from 'react';
import { X, ChevronRight, ChevronLeft, Maximize2 } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/restaurantConfig';
import { SectionOrnament } from './Icons';
import { useLanguage } from '../context/LanguageContext';

export default function GallerySection() {
  const { t, isRtl, getGalleryItemText } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;
  const currentText = currentItem ? getGalleryItemText(currentItem) : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          isRtl
            ? (prev + 1) % visibleItems.length
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          isRtl
            ? (prev - 1 + visibleItems.length) % visibleItems.length
            : (prev + 1) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, visibleItems.length, isRtl]);

  const goPrev = () => {
    setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
  };

  const goNext = () => {
    setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
  };

  return (
    <section id="gallery" className="relative py-20 sm:py-28 bg-[#0d0c0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[#d4af6a] text-sm font-semibold tracking-wider mb-2">
            {t.gallery.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5ecda]">
            {t.gallery.heading}
          </h2>
          <SectionOrnament />
          <p className="text-[#c2b7a3] text-base leading-relaxed mt-3">
            {t.gallery.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto no-scrollbar pb-2 mb-10">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 px-5 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#d4af6a] text-[#0d0c0a] border-[#d4af6a]'
                    : 'bg-[#151310] text-[#f5ecda]/80 border-[#f5ecda]/10 hover:border-[#d4af6a]/45 hover:text-[#d4af6a]'
                }`}
              >
                {t.gallery.categories[cat.id] || cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => {
            const localized = getGalleryItemText(item);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-3xl border border-[#f5ecda]/10 hover:border-[#d4af6a]/45 bg-[#151310] cursor-pointer transition-all duration-300 shadow-xl shadow-black/30 aspect-[4/3] ${
                  isRtl ? 'text-right' : 'text-left'
                } ${
                  activeCategory === 'all' && item.span ? `${item.span} lg:aspect-auto lg:min-h-[300px]` : ''
                }`}
                aria-label={localized.title}
              >
                <img
                  src={item.image}
                  alt={localized.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/90 via-[#0d0c0a]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <span
                  className={`absolute top-4 w-9 h-9 rounded-full bg-[#0d0c0a]/65 backdrop-blur-sm border border-[#d4af6a]/30 flex items-center justify-center text-[#d4af6a] opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 ${
                    isRtl ? 'left-4' : 'right-4'
                  }`}
                >
                  <Maximize2 className="w-4 h-4" />
                </span>

                <div className="absolute bottom-0 inset-x-0 p-5">
                  <span className="inline-block text-xs font-semibold text-[#d4af6a] mb-1">
                    {localized.categoryLabel}
                  </span>
                  <p className="font-display text-lg sm:text-xl font-bold text-[#f5ecda] leading-snug">
                    {localized.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {currentItem && currentText && (
        <div
          id="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={currentText.title}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={t.gallery.closeAria}
            className={`absolute top-5 z-20 w-11 h-11 rounded-full bg-[#151310]/90 border border-[#d4af6a]/35 text-[#f5ecda] hover:text-[#d4af6a] hover:border-[#d4af6a] flex items-center justify-center transition-colors cursor-pointer ${
              isRtl ? 'left-5' : 'right-5'
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isRtl) goPrev();
              else goNext();
            }}
            aria-label={isRtl ? t.gallery.prevAria : t.gallery.nextAria}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#151310]/90 border border-[#d4af6a]/35 text-[#f5ecda] hover:text-[#d4af6a] hover:border-[#d4af6a] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isRtl) goNext();
              else goPrev();
            }}
            aria-label={isRtl ? t.gallery.nextAria : t.gallery.prevAria}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#151310]/90 border border-[#d4af6a]/35 text-[#f5ecda] hover:text-[#d4af6a] hover:border-[#d4af6a] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <figure
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentItem.image}
              alt={currentText.title}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl border border-[#d4af6a]/25 shadow-2xl object-contain"
            />
            <figcaption className="mt-4 text-center px-4">
              <span className="text-xs font-semibold text-[#d4af6a] block mb-1">
                {currentText.categoryLabel} • {lightboxIndex + 1} / {visibleItems.length}
              </span>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#f5ecda]">
                {currentText.title}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
