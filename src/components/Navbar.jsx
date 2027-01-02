import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, ClipboardList } from 'lucide-react';
import { BrandEmblem } from './Icons';
import { NAV_LINKS, RESTAURANT_CONFIG } from '../data/restaurantConfig';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ cartCount, onOpenCart, onOpenOrdersApp, onOpenTrackOrder, activeSection }) {
  const { t, isRtl } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled ? 'py-2.5 px-3 sm:px-6' : 'py-4 px-3 sm:px-6'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 py-2.5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 ${
            isScrolled
              ? 'bg-[#120f0c]/95 backdrop-blur-xl border-[#facc15]/30 shadow-[0_10px_35px_rgba(0,0,0,0.65)]'
              : 'bg-[#120f0c]/75 backdrop-blur-md border-[#facc15]/20 shadow-lg shadow-black/40'
          }`}
        >
          {/* الشعار واسم المطعم */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="flex items-center gap-3 group shrink-0"
            aria-label={RESTAURANT_CONFIG.name}
          >
            <div className="p-1 rounded-xl bg-[#0b0a09]/80 border border-[#facc15]/35 shadow-[0_0_15px_rgba(250,204,21,0.18)] group-hover:shadow-[0_0_20px_rgba(250,204,21,0.35)] transition-all">
              <BrandEmblem className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="flex flex-col leading-tight">
              <span dir="ltr" className="font-brand text-xl sm:text-2xl font-bold text-[#faf6ef] tracking-wider">
                {RESTAURANT_CONFIG.name}
              </span>
              <span dir="ltr" className="text-[11px] text-[#facc15] font-semibold tracking-wide hidden sm:block">
                Drinks &amp; Burger.
              </span>
            </div>
          </a>

          {/* روابط التنقل لسطح المكتب */}
          <nav aria-label={t.nav.mainNavAria} className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-[#d4af6a]'
                      : 'text-[#f5ecda]/85 hover:text-[#d4af6a]'
                  }`}
                >
                  {t.nav[link.id]}
                  {isActive && (
                    <span className="absolute bottom-0.5 right-4 left-4 h-px bg-[#d4af6a]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* زر متابعة طلبي وزر تسجيل الدخول للطلبات وزر السلة وزر قائمة الموبايل */}
          <div className="flex items-center gap-2">
            <button
              id="nav-track-order-btn"
              type="button"
              onClick={onOpenTrackOrder}
              aria-label={t.nav.trackOrder}
              title={t.nav.trackOrder}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2.5 rounded-full bg-[#1e1a15] hover:bg-[#2a231c] text-[#faf6ef] border border-[#f5ecda]/20 hover:border-[#facc15]/50 font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer"
            >
              <span>{t.nav.trackOrder}</span>
            </button>

            <button
              id="nav-orders-app-btn"
              type="button"
              onClick={onOpenOrdersApp}
              aria-label="تسجيل دخول الطلبات"
              title="تسجيل دخول الطلبات"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2.5 rounded-full bg-[#1e1a15] hover:bg-[#2a231c] text-[#facc15] border border-[#facc15]/35 font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" />
              <span className="hidden md:inline">الطلبات</span>
            </button>

            <button
              id="nav-cart-btn"
              type="button"
              onClick={onOpenCart}
              aria-label={t.nav.openCartAria}
              className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-[#d4af6a] hover:bg-[#e7cb92] text-[#0d0c0a] font-bold text-sm transition-all duration-200 shadow-md shadow-[#d4af6a]/15 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-extrabold transition-transform ${
                  cartCount > 0
                    ? 'bg-[#0d0c0a] text-[#d4af6a] scale-100'
                    : 'bg-[#0d0c0a]/20 text-[#0d0c0a]'
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.openMenuAria}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#d4af6a]/30 bg-[#151310]/80 text-[#f5ecda] hover:border-[#d4af6a] hover:text-[#d4af6a] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* قائمة الموبايل الجانبية (تتكيّف مع RTL/LTR) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 h-full w-72 max-w-[82vw] bg-[#151310] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            isRtl
              ? `right-0 border-l border-[#d4af6a]/20 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`
              : `left-0 border-r border-[#d4af6a]/20 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`
          }`}
        >
          <div className="flex items-center justify-between px-5 py-5 border-b border-[#f5ecda]/10">
            <div className="flex items-center gap-2.5">
              <BrandEmblem className="w-9 h-9" />
              <span dir="ltr" className="font-brand text-xl font-bold text-[#f5ecda] tracking-wide">
                {RESTAURANT_CONFIG.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t.nav.closeMenuAria}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#c2b7a3] hover:text-[#d4af6a] hover:bg-[#26211b] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label={t.nav.mobileNavAria} className="flex-1 px-4 py-6 flex flex-col gap-1.5 overflow-y-auto">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  className={`px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#d4af6a]/15 text-[#d4af6a] border border-[#d4af6a]/30'
                      : 'text-[#f5ecda]/90 hover:bg-[#26211b] hover:text-[#d4af6a]'
                  }`}
                >
                  {t.nav[link.id]}
                </a>
              );
            })}
          </nav>

          <div className="p-5 border-t border-[#f5ecda]/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              className="w-full flex items-center justify-center gap-2.5 py-3 rounded-xl bg-[#d4af6a] text-[#0d0c0a] font-bold hover:bg-[#e7cb92] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t.nav.openCartCount(cartCount)}</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
