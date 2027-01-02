import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Check } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import LanguageSwitcher from './components/LanguageSwitcher';
import OrdersAppModal from './components/OrdersAppModal';
import TrackOrderModal from './components/TrackOrderModal';
import { BrandEmblem } from './components/Icons';
import { NAV_LINKS, RESTAURANT_CONFIG } from './data/restaurantConfig';
import { useLanguage } from './context/LanguageContext';

const CART_STORAGE_KEY = 'java_zone_cart_v1';

export default function App() {
  const { dir, t, getMenuItemText } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isTrackOpen, setIsTrackOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState(null);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleAddToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const existing = prev.find((p) => p.id === item.id);
        if (existing) {
          return prev.map((p) =>
            p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
          );
        }
        return [
          ...prev,
          {
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1,
          },
        ];
      });
      showToast(t.menu.addedToast(getMenuItemText(item).name));
    },
    [showToast, t, getMenuItemText]
  );

  const handleUpdateQty = useCallback((id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
      );
    }
  }, []);

  const handleRemoveItem = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderNow = () => {
    if (cartCount > 0) {
      setIsCartOpen(true);
    } else {
      scrollToMenu();
    }
  };

  return (
    <div dir={dir} className="min-h-screen bg-[#0d0c0a] text-[#f5ecda] relative">
      {/* شاشة تحميل أنيقة */}
      <div
        className={`fixed inset-0 z-[60] bg-[#0d0c0a] flex flex-col items-center justify-center transition-opacity duration-500 ${
          isLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isLoading}
      >
        <BrandEmblem className="w-16 h-16 animate-pulse mb-4" />
        <p dir="ltr" className="font-brand text-3xl sm:text-4xl font-bold tracking-wide text-[#d4af6a]">
          {RESTAURANT_CONFIG.name}
        </p>
        <div className="mt-4 w-36 h-0.5 rounded-full bg-[#26211b] overflow-hidden">
          <div className="w-full h-full skeleton-shimmer" />
        </div>
      </div>

      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrdersApp={() => setIsOrdersOpen(true)}
        onOpenTrackOrder={() => setIsTrackOpen(true)}
        activeSection={activeSection}
      />

      <main>
        <Hero onExploreMenu={scrollToMenu} onOrderNow={handleOrderNow} />
        <MenuSection
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
        />
        <AboutSection />
        <GallerySection />
        <ContactSection />
      </main>

      <Footer />

      {/* زر اللغة الجانبي */}
      <LanguageSwitcher />

      {/* درج سلة الطلبات */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* تطبيق إدارة الطلبات وتسجيل الدخول */}
      <OrdersAppModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
      />

      {/* نافذة متابعة حالة الطلب */}
      <TrackOrderModal
        isOpen={isTrackOpen}
        onClose={() => setIsTrackOpen(false)}
      />

      {/* إشعار الإضافة للسلة */}
      <div
        className={`fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          toast
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#1e1a15] border border-[#d4af6a]/45 text-[#f5ecda] text-sm font-medium shadow-2xl shadow-black/60 whitespace-nowrap max-w-[90vw]">
          <span className="w-5 h-5 rounded-full bg-[#d4af6a] text-[#0d0c0a] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </span>
          <span className="truncate">{toast}</span>
        </div>
      </div>
    </div>
  );
}
