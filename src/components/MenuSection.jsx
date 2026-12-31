import React, { useMemo, useState } from 'react';
import { Search, X, Plus, Minus, ShoppingBag, Info } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantConfig';
import { SectionOrnament } from './Icons';
import { useLanguage } from '../context/LanguageContext';

export default function MenuSection({ cart, onAddToCart, onUpdateQty }) {
  const { t, isRtl, getMenuItemText } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const cartQtyMap = useMemo(() => {
    const map = {};
    cart.forEach((item) => {
      map[item.id] = item.quantity;
    });
    return map;
  }, [cart]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const localized = getMenuItemText(item);
      return (
        localized.name.toLowerCase().includes(query) ||
        localized.description.toLowerCase().includes(query) ||
        localized.categoryLabel.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery, getMenuItemText]);

  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return MENU_ITEMS.length;
    return MENU_ITEMS.filter((item) => item.category === categoryId).length;
  };

  return (
    <section id="menu" className="relative py-20 sm:py-28 bg-[#0d0c0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس القسم */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[#d4af6a] text-sm font-semibold tracking-wider mb-2">
            {t.menu.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5ecda]">
            {t.menu.heading}
          </h2>
          <SectionOrnament />
          <p className="text-[#c2b7a3] text-base leading-relaxed mt-3">
            {t.menu.subtitle}
          </p>
        </div>

        {/* تنويه البيانات التجريبية */}
        <div className="max-w-3xl mx-auto mb-10 px-4 py-3 rounded-2xl border border-[#d4af6a]/25 bg-[#151310]/90 flex items-start sm:items-center gap-3 text-sm text-[#e5d8bf]">
          <Info className="w-5 h-5 text-[#d4af6a] shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed">{t.menu.sampleNotice}</p>
        </div>

        {/* شريط البحث وفلاتر الأقسام */}
        <div className="mb-12 space-y-6">
          <div className="max-w-md mx-auto relative">
            <Search
              className={`w-5 h-5 text-[#d4af6a]/80 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                isRtl ? 'right-4' : 'left-4'
              }`}
            />
            <input
              id="menu-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              aria-label={t.menu.searchAria}
              className={`w-full py-3.5 rounded-full bg-[#151310] border border-[#f5ecda]/12 focus:border-[#d4af6a]/70 text-[#f5ecda] placeholder:text-[#8e8372] outline-none transition-colors text-sm sm:text-base ${
                isRtl ? 'pr-12 pl-11' : 'pl-12 pr-11'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.menu.clearSearchAria}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[#c2b7a3] hover:text-[#d4af6a] hover:bg-[#26211b] absolute top-1/2 -translate-y-1/2 transition-colors cursor-pointer ${
                  isRtl ? 'left-2' : 'right-2'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label={t.menu.tabsAria}
            className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 justify-start lg:justify-center"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  id={`menu-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                    active
                      ? 'bg-[#d4af6a] text-[#0d0c0a] border-[#d4af6a] shadow-lg shadow-[#d4af6a]/15'
                      : 'bg-[#151310] text-[#f5ecda]/85 border-[#f5ecda]/10 hover:border-[#d4af6a]/45 hover:text-[#d4af6a]'
                  }`}
                >
                  <span>{t.menu.categories[category.id] || category.label}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      active
                        ? 'bg-[#0d0c0a]/15 text-[#0d0c0a]'
                        : 'bg-[#26211b] text-[#c2b7a3]'
                    }`}
                  >
                    {getCategoryCount(category.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* شبكة الأصناف */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredItems.map((item) => {
              const qtyInCart = cartQtyMap[item.id] || 0;
              const localized = getMenuItemText(item);
              return (
                <article
                  key={item.id}
                  className="group bg-[#151310] rounded-3xl overflow-hidden border border-[#f5ecda]/8 hover:border-[#d4af6a]/35 transition-all duration-300 flex flex-col shadow-xl shadow-black/25 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1e1a15]">
                    <img
                      src={item.image}
                      alt={localized.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = './images/hero-feast.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151310]/85 via-transparent to-transparent" />

                    <span
                      className={`absolute top-3.5 px-3 py-1 rounded-full text-xs font-medium bg-[#0d0c0a]/75 backdrop-blur-sm text-[#f5ecda] border border-[#f5ecda]/15 ${
                        isRtl ? 'right-3.5' : 'left-3.5'
                      }`}
                    >
                      {localized.categoryLabel}
                    </span>

                    {localized.tag && (
                      <span
                        className={`absolute top-3.5 px-3 py-1 rounded-full text-xs font-bold bg-[#d4af6a] text-[#0d0c0a] ${
                          isRtl ? 'left-3.5' : 'right-3.5'
                        }`}
                      >
                        {localized.tag}
                      </span>
                    )}
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-bold text-[#f5ecda] group-hover:text-[#e7cb92] transition-colors leading-snug mb-2">
                      {localized.name}
                    </h3>
                    <p className="text-[#c2b7a3] text-sm leading-relaxed flex-1 mb-5">
                      {localized.description}
                    </p>

                    <div className="pt-4 border-t border-[#f5ecda]/8 flex items-center justify-between gap-3">
                      <div className="flex flex-col">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-extrabold text-[#d4af6a] tabular-nums">
                            {item.price}
                          </span>
                          <span className="text-xs font-semibold text-[#c2b7a3]">
                            {t.currency}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#8e8372]">{t.samplePrice}</span>
                      </div>

                      {qtyInCart === 0 ? (
                        <button
                          id={`add-item-${item.id}`}
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#26211b] hover:bg-[#d4af6a] text-[#f5ecda] hover:text-[#0d0c0a] border border-[#d4af6a]/35 font-bold text-sm transition-all duration-200 cursor-pointer"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span>{t.menu.addToOrder}</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 p-1 rounded-full bg-[#26211b] border border-[#d4af6a]/50">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, qtyInCart - 1)}
                            aria-label={t.cart.decreaseAria}
                            className="w-8 h-8 rounded-full flex items-center justify-center bg-[#151310] text-[#f5ecda] hover:bg-[#d4af6a] hover:text-[#0d0c0a] transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="min-w-[24px] text-center text-sm font-bold text-[#d4af6a] tabular-nums">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, qtyInCart + 1)}
                            aria-label={t.cart.increaseAria}
                            className="w-8 h-8 rounded-full flex items-center justify-center bg-[#d4af6a] text-[#0d0c0a] hover:bg-[#e7cb92] transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 px-4 rounded-3xl bg-[#151310] border border-[#f5ecda]/8">
            <Search className="w-10 h-10 text-[#d4af6a]/60 mx-auto mb-3" />
            <h3 className="font-display text-2xl font-bold text-[#f5ecda] mb-2">
              {t.menu.emptyTitle}
            </h3>
            <p className="text-[#c2b7a3] text-sm mb-5">{t.menu.emptyDesc}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-6 py-2.5 rounded-full bg-[#d4af6a] text-[#0d0c0a] font-bold text-sm hover:bg-[#e7cb92] transition-colors cursor-pointer"
            >
              {t.menu.showAll}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
