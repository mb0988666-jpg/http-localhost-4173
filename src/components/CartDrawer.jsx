import React, { useState, useEffect, useMemo } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Store, CheckCircle2 } from 'lucide-react';
import { MENU_ITEMS, RESTAURANT_CONFIG, buildWhatsAppUrl } from '../data/restaurantConfig';
import { addOrder } from '../data/orderStore';
import { WhatsAppIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const { t, isRtl, getMenuItemText } = useLanguage();
  const [orderType, setOrderType] = useState('delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const getItemName = (cartItem) => {
    const base = MENU_ITEMS.find((m) => m.id === cartItem.id);
    return base ? getMenuItemText(base).name : cartItem.name;
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const [showConfirm, setShowConfirm] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState(null);

  const handleCheckout = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (cart.length === 0) {
      setErrorMsg(t.cart.errEmpty);
      return;
    }
    if (!customerName.trim()) {
      setErrorMsg(t.cart.errName);
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setErrorMsg(t.cart.errPhone);
      return;
    }
    if (orderType === 'delivery' && !address.trim()) {
      setErrorMsg(t.cart.errAddress);
      return;
    }

    setShowConfirm(true);
  };

  const confirmAndSendOrder = () => {
    const created = addOrder({
      orderType,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: orderType === 'delivery' ? address.trim() : '',
      notes: notes.trim(),
      items: cart.map((item) => ({
        id: item.id,
        name: getItemName(item),
        quantity: item.quantity,
        price: item.price,
      })),
      total: subtotal,
    });

    setShowConfirm(false);
    setPlacedOrderId(created.id);
    setSubmittedNotice(true);
    onClearCart();
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.title}
        className={`absolute top-0 h-full w-full sm:w-[440px] bg-[#151310] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isRtl
            ? `left-0 border-r border-[#d4af6a]/20 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`
            : `right-0 border-l border-[#d4af6a]/20 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`
        }`}
      >
        {/* رأس السلة */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#f5ecda]/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#d4af6a]/15 border border-[#d4af6a]/30 flex items-center justify-center text-[#d4af6a]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f5ecda] leading-none">
                {t.cart.title}
              </h2>
              <p className="text-xs text-[#c2b7a3] mt-1">
                {t.cart.itemsCount(totalItems)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs text-[#c2b7a3] hover:text-red-400 px-2.5 py-1.5 rounded-lg hover:bg-red-500/10 transition-colors cursor-pointer"
              >
                {t.cart.clear}
              </button>
            )}
            <button
              id="close-cart-btn"
              type="button"
              onClick={onClose}
              aria-label={t.cart.closeAria}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#c2b7a3] hover:text-[#d4af6a] hover:bg-[#26211b] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 rounded-full bg-[#1e1a15] border border-[#f5ecda]/10 flex items-center justify-center mb-4">
                <ShoppingBag className="w-9 h-9 text-[#d4af6a]/60" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#f5ecda] mb-2">
                {t.cart.emptyTitle}
              </h3>
              <p className="text-sm text-[#c2b7a3] max-w-xs mb-6 leading-relaxed">
                {t.cart.emptyDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full bg-[#d4af6a] text-[#0d0c0a] font-bold text-sm hover:bg-[#e7cb92] transition-colors cursor-pointer"
              >
                {t.cart.browseMenu}
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3.5">
                {cart.map((item) => {
                  const displayName = getItemName(item);
                  return (
                    <div
                      key={item.id}
                      className="flex gap-3.5 p-3 rounded-2xl bg-[#1e1a15] border border-[#f5ecda]/8"
                    >
                      <img
                        src={item.image}
                        alt={displayName}
                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-sm text-[#f5ecda] leading-snug line-clamp-2">
                            {displayName}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={t.cart.removeAria(displayName)}
                            className="text-[#8e8372] hover:text-red-400 p-1 rounded-lg transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-2">
                          <span className="text-sm font-bold text-[#d4af6a] tabular-nums">
                            {item.price * item.quantity} {t.currency}
                          </span>

                          <div className="inline-flex items-center gap-1.5 bg-[#151310] rounded-full p-0.5 border border-[#f5ecda]/10">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                              aria-label={t.cart.decreaseAria}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[#f5ecda] hover:bg-[#26211b] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-[20px] text-center text-xs font-bold text-[#f5ecda] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                              aria-label={t.cart.increaseAria}
                              className="w-7 h-7 rounded-full flex items-center justify-center bg-[#d4af6a] text-[#0d0c0a] hover:bg-[#e7cb92] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-[#1e1a15] border border-[#d4af6a]/20 space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-[#c2b7a3]">
                  <span>{t.cart.summaryItems}</span>
                  <span className="tabular-nums">{totalItems}</span>
                </div>
                <div className="flex items-center justify-between text-[#c2b7a3]">
                  <span>{t.cart.summaryMethod}</span>
                  <span>{orderType === 'delivery' ? t.cart.delivery : t.cart.pickup}</span>
                </div>
                <div className="pt-2.5 border-t border-[#f5ecda]/10 flex items-center justify-between">
                  <span className="font-bold text-[#f5ecda]">{t.cart.estimatedTotal}</span>
                  <span className="text-xl font-extrabold text-[#facc15] tabular-nums">
                    {subtotal} {t.currency}
                  </span>
                </div>
              </div>

              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
                <h3 className="font-display text-xl font-bold text-[#f5ecda]">
                  {t.cart.formTitle}
                </h3>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                      orderType === 'delivery'
                        ? 'bg-[#d4af6a]/15 border-[#d4af6a] text-[#d4af6a]'
                        : 'bg-[#1e1a15] border-[#f5ecda]/10 text-[#c2b7a3] hover:border-[#d4af6a]/40'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>{t.cart.deliveryShort}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('pickup')}
                    className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                      orderType === 'pickup'
                        ? 'bg-[#d4af6a]/15 border-[#d4af6a] text-[#d4af6a]'
                        : 'bg-[#1e1a15] border-[#f5ecda]/10 text-[#c2b7a3] hover:border-[#d4af6a]/40'
                    }`}
                  >
                    <Store className="w-4 h-4" />
                    <span>{t.cart.pickupShort}</span>
                  </button>
                </div>

                <div>
                  <label htmlFor="customer-name" className="block text-xs font-medium text-[#c2b7a3] mb-1.5">
                    {t.cart.nameLabel} <span className="text-[#d4af6a]">*</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.cart.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#0d0c0a] border border-[#f5ecda]/12 focus:border-[#d4af6a] text-[#f5ecda] placeholder:text-[#8e8372] text-sm outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="customer-phone" className="block text-xs font-medium text-[#c2b7a3] mb-1.5">
                    {t.cart.phoneLabel} <span className="text-[#d4af6a]">*</span>
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0100 000 0000"
                    className={`w-full px-4 py-3 rounded-xl bg-[#0d0c0a] border border-[#f5ecda]/12 focus:border-[#d4af6a] text-[#f5ecda] placeholder:text-[#8e8372] text-sm outline-none transition-colors ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  />
                </div>

                {orderType === 'delivery' && (
                  <div>
                    <label htmlFor="customer-address" className="block text-xs font-medium text-[#c2b7a3] mb-1.5">
                      {t.cart.addressLabel} <span className="text-[#d4af6a]">*</span>
                    </label>
                    <textarea
                      id="customer-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.cart.addressPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-[#0d0c0a] border border-[#f5ecda]/12 focus:border-[#d4af6a] text-[#f5ecda] placeholder:text-[#8e8372] text-sm outline-none transition-colors resize-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="customer-notes" className="block text-xs font-medium text-[#c2b7a3] mb-1.5">
                    {t.cart.notesLabel}
                  </label>
                  <input
                    id="customer-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.cart.notesPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#0d0c0a] border border-[#f5ecda]/12 focus:border-[#d4af6a] text-[#f5ecda] placeholder:text-[#8e8372] text-sm outline-none transition-colors"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                {submittedNotice && (
                  <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3.5 py-2.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{t.cart.submittedOk}</span>
                  </div>
                )}
              </form>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-[#f5ecda]/10 bg-[#151310] shrink-0">
            {showConfirm ? (
              <div className="space-y-3 p-3.5 rounded-2xl bg-[#1e1a15] border border-[#facc15]/40">
                <p className="text-sm font-bold text-[#faf6ef] text-center">
                  هل أنت متأكد من تأكيد وإرسال الطلب؟
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    id="confirm-order-yes-btn"
                    type="button"
                    onClick={confirmAndSendOrder}
                    className="py-3 rounded-full bg-[#facc15] hover:bg-[#fde047] text-[#0b0a09] font-extrabold text-sm transition-colors cursor-pointer"
                  >
                    نعم، تأكيد الطلب
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowConfirm(false)}
                    className="py-3 rounded-full bg-[#0b0a09] text-[#c2b7a3] hover:text-[#faf6ef] border border-[#f5ecda]/15 font-bold text-sm transition-colors cursor-pointer"
                  >
                    تعديل
                  </button>
                </div>
              </div>
            ) : (
              <button
                id="place-order-btn"
                type="submit"
                form="checkout-form"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-[#facc15] hover:bg-[#fde047] text-[#0b0a09] font-extrabold text-base transition-all shadow-lg shadow-[#facc15]/15 cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>تأكيد وإرسال الطلب</span>
              </button>
            )}
          </div>
        )}
        {placedOrderId && submittedNotice && (
          <div className="p-4 bg-emerald-500/15 border-t border-emerald-500/30 text-center space-y-1">
            <p className="text-xs font-bold text-emerald-300">
              تم إرسال طلبك بنجاح! رقم الطلب: <span dir="ltr">#{placedOrderId}</span>
            </p>
            <p className="text-[11px] text-[#c2b7a3]">
              يمكنك متابعة حالة طلبك من زر &quot;متابعة طلبي&quot; في الأعلى.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
