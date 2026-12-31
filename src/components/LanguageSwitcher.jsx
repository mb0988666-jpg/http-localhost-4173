import React, { useState, useEffect, useRef } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang, languages, currentLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="fixed left-4 bottom-5 sm:left-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-40"
    >
      {/* لوحة اختيار اللغة */}
      <div
        id="language-menu-panel"
        role="menu"
        aria-label={t.langSwitcher.title}
        className={`absolute left-0 bottom-14 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-[62px] w-48 rounded-2xl bg-[#151310]/96 backdrop-blur-xl border border-[#d4af6a]/35 shadow-2xl shadow-black/70 overflow-hidden transition-all duration-250 origin-bottom-left sm:origin-left ${
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <div className="px-3.5 py-2.5 border-b border-[#f5ecda]/10 flex items-center gap-2 text-xs font-semibold text-[#d4af6a]">
          <Globe className="w-3.5 h-3.5" />
          <span>{t.langSwitcher.title}</span>
        </div>

        <div className="p-1.5 space-y-1">
          {languages.map((item) => {
            const active = lang === item.code;
            return (
              <button
                key={item.code}
                id={`lang-option-${item.code}`}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setLang(item.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#d4af6a] text-[#0d0c0a] font-bold'
                    : 'text-[#f5ecda]/90 hover:bg-[#26211b] hover:text-[#d4af6a]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-base leading-none">{item.flag}</span>
                  <span>{item.label}</span>
                </span>
                {active ? (
                  <Check className="w-4 h-4 stroke-[2.8]" />
                ) : (
                  <span className="text-[11px] font-semibold opacity-60">{item.short}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* زر اللغة الجانبي الثابت */}
      <button
        id="side-language-btn"
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={t.langSwitcher.aria}
        title={t.langSwitcher.title}
        className={`group flex sm:flex-col items-center justify-center gap-2 sm:gap-1.5 px-3.5 py-3 sm:px-3 sm:py-4 rounded-full sm:rounded-l-none sm:rounded-r-2xl bg-[#151310]/92 hover:bg-[#1e1a15] backdrop-blur-md border border-[#d4af6a]/45 sm:border-l-0 text-[#f5ecda] shadow-2xl shadow-black/60 transition-all duration-200 cursor-pointer ${
          isOpen ? 'border-[#d4af6a] bg-[#1e1a15]' : ''
        }`}
      >
        <Globe className="w-5 h-5 text-[#d4af6a] transition-transform duration-300 group-hover:rotate-12" />
        <span className="text-xs font-extrabold tracking-wider text-[#d4af6a]">
          {currentLanguage.short}
        </span>
        <span className="text-sm leading-none sm:mt-0.5">{currentLanguage.flag}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#c2b7a3] sm:hidden transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
    </div>
  );
}
