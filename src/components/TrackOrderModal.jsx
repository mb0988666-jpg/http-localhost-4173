import React, { useState, useEffect } from 'react';
import { X, Clock, CheckCircle2, XCircle, ChefHat, PackageCheck, Search } from 'lucide-react';
import { getOrders, subscribeToOrders, ORDER_STATUSES } from '../data/orderStore';
import { BrandEmblem } from './Icons';

export default function TrackOrderModal({ isOpen, onClose }) {
  const [orders, setOrders] = useState(() => getOrders());
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setOrders(getOrders());
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    return subscribeToOrders((updated) => setOrders(updated));
  }, []);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? orders.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.phone?.toLowerCase().includes(q) ||
          o.customerName?.toLowerCase().includes(q)
      )
    : orders;

  const getStatusIcon = (status) => {
    if (status === 'accepted') return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    if (status === 'rejected') return <XCircle className="w-5 h-5 text-red-400" />;
    if (status === 'preparing') return <ChefHat className="w-5 h-5 text-sky-400" />;
    if (status === 'ready' || status === 'completed') return <PackageCheck className="w-5 h-5 text-teal-400" />;
    return <Clock className="w-5 h-5 text-[#facc15]" />;
  };

  return (
    <div
      id="track-order-modal"
      role="dialog"
      aria-modal="true"
      aria-label="متابعة حالة الطلب"
      dir="rtl"
      className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] bg-[#120f0c] border border-[#facc15]/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#f5ecda]/10 bg-[#0b0a09]">
          <div className="flex items-center gap-3">
            <BrandEmblem className="w-8 h-8" />
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#faf6ef] leading-none">
                متابعة حالة طلبي
              </h2>
              <p className="text-xs text-[#c2b7a3] mt-1">
                تحديث مباشر لحالة طلبك (قيد الانتظار / مقبول / مرفوض)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#c2b7a3] hover:text-[#facc15] hover:bg-[#1e1a15] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
          <div className="relative">
            <Search className="w-4 h-4 text-[#facc15]/80 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث برقم الطلب (مثل JZ-1001) أو رقم الهاتف..."
              className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#0b0a09] border border-[#f5ecda]/15 focus:border-[#facc15] text-[#faf6ef] placeholder:text-[#8e8372] text-sm outline-none transition-colors"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl bg-[#181410] border border-[#f5ecda]/10">
              <Clock className="w-10 h-10 text-[#facc15]/60 mx-auto mb-3" />
              <p className="font-display text-xl font-bold text-[#faf6ef] mb-1">
                لا توجد طلبات مسجلة حالياً
              </p>
              <p className="text-xs text-[#c2b7a3]">
                أضف أصنافاً من المنيو وأكد طلبك ليظهر هنا فوراً.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filtered.map((order) => {
                const stMeta =
                  ORDER_STATUSES.find((s) => s.id === order.status) || ORDER_STATUSES[0];
                return (
                  <div
                    key={order.id}
                    className="p-4 sm:p-5 rounded-2xl bg-[#181410] border border-[#f5ecda]/10 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {getStatusIcon(order.status)}
                        <span dir="ltr" className="font-brand text-base font-bold text-[#facc15]">
                          #{order.id}
                        </span>
                      </div>
                      <span className={`text-xs font-bold px-3.5 py-1 rounded-full border ${stMeta.color}`}>
                        {stMeta.label}
                      </span>
                    </div>

                    <div className="text-xs text-[#c2b7a3] flex flex-wrap items-center justify-between gap-2">
                      <span>العميل: <strong className="text-[#faf6ef]">{order.customerName}</strong></span>
                      <span className="font-bold text-[#facc15] tabular-nums">{order.total} ج.م</span>
                    </div>

                    <div className="bg-[#0b0a09]/70 rounded-xl p-3 space-y-1.5">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-xs text-[#faf6ef]">
                          <span>{item.name} × {item.quantity}</span>
                          <span className="text-[#c2b7a3] tabular-nums">{item.price * item.quantity} ج.م</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
