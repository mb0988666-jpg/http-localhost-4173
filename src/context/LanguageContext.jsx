import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../data/translations';
import { MENU_ITEM_TRANSLATIONS, GALLERY_ITEM_TRANSLATIONS } from '../data/localizedCatalog';

const LANG_STORAGE_KEY = 'java_zone_lang_v1';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch {
      // ignore storage errors
    }
    return 'ar';
  });

  const meta = useMemo(
    () => SUPPORTED_LANGUAGES.find((l) => l.code === lang) || SUPPORTED_LANGUAGES[0],
    [lang]
  );

  const t = TRANSLATIONS[lang] || TRANSLATIONS.ar;
  const dir = meta.dir;
  const isRtl = dir === 'rtl';

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.seoTitle;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', t.seoDescription);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.seoTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.seoDescription);
  }, [lang, dir, t.seoTitle, t.seoDescription]);

  const value = useMemo(() => {
    const getMenuItemText = (item) => {
      if (lang === 'ar') {
        return {
          name: item.name,
          description: item.description,
          categoryLabel: t.menu.categories[item.category] || item.categoryLabel,
          tag: item.tag,
        };
      }
      const tr = MENU_ITEM_TRANSLATIONS[lang]?.[item.id];
      return {
        name: tr?.name || item.name,
        description: tr?.description || item.description,
        categoryLabel: t.menu.categories[item.category] || item.categoryLabel,
        tag: tr?.tag || undefined,
      };
    };

    const getGalleryItemText = (item) => {
      if (lang === 'ar') {
        return {
          title: item.title,
          categoryLabel: item.categoryLabel,
        };
      }
      const tr = GALLERY_ITEM_TRANSLATIONS[lang]?.[item.id];
      return {
        title: tr?.title || item.title,
        categoryLabel: tr?.categoryLabel || item.categoryLabel,
      };
    };

    return {
      lang,
      setLang,
      dir,
      isRtl,
      t,
      currentLanguage: meta,
      languages: SUPPORTED_LANGUAGES,
      getMenuItemText,
      getGalleryItemText,
    };
  }, [lang, dir, isRtl, t, meta]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
