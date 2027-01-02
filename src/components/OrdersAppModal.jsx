import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Lock,
  User,
  Eye,
  EyeOff,
  LogOut,
  ClipboardList,
  Clock,
  Phone,
  MapPin,
  Truck,
  Store,
  Trash2,
  CheckCircle2,
  ChefHat,
  PackageCheck,
} from 'lucide-react';
import {
  getOrders,
  updateOrderStatus,
  deleteOrder,
  subscribeToOrders,
  ORDER_STATUSES,
} from '../data/orderStore';
import { BrandEmblem } from './Icons';

const ADMIN_USER = 'mb0';
const ADMIN_PASS = 'mmbb0000';
const AUTH_SESSION_KEY = 'java_zone_admin_logged_in';

export default function OrdersAppModal({ isOpen, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(AUTH_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [orders, setOrders] = useState(() => getOrders());
  const [statusFilter, setStatusFilter] = useState('all');
  const [pendingStatusChange, setPendingStatusChange] = useState(null); // { orderId, status, label }

  useEffect(() => {
    if (!isOpen) return;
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
    const unsub = subscribeToOrders((updated) => {
      setOrders(updated);
    });
    return unsub;
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    if (username.trim() === ADMIN_USER && password === ADMIN_PASS) {
      setIsAuthenticated(true);
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      } catch {
        // ignore
      }
      setPassword('');
    } else {
      setLoginError('اسم المستخدم أو كلمة المرور غير صحيحة.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const stats = useMemo(() => {
    const total = orders.length;
    const newCount = orders.filter((o) => o.status === 'pending' || o.status === 'new').length;
    const preparingCount = orders.filter((o) => o.status === 'preparing').length;
    const revenue = orders
      .filter((o) => o.status !== 'rejected' && o.status !== 'cancelled')
      .reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    return { total, newCount, preparingCount, revenue };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'all') return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  if (!isOpen) return null;

  return (
    <div
      id="orders-app-modal"
      role="dialog"
      aria-modal="true"
      aria-label="تطبيق إدارة طلبات Java Zone"
      dir="rtl"
      className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-[#120f0c] border border-[#facc15]/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* شريط علوي */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#f5ecda]/10 bg-[#0b0a09]">
          <div className="flex items-center gap-3">
            <BrandEmblem className="w-9 h-9" />
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#faf6ef] leading-none">
                تطبيق إدارة الطلبات — <span dir="ltr" className="font-brand text-[#facc15]">JAVA ZONE</span>
              </h2>
              <p className="text-xs text-[#c2b7a3] mt-1">
                {isAuthenticated ? 'متصل بالموقع • تحديث لحظي للطلبات' : 'تسجيل دخول الإدارة'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-300 text-xs font-bold border border-red-500/30 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#c2b7a3] hover:text-[#facc15] hover:bg-[#1e1a15] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* المحتوى */}
        {!isAuthenticated ? (
          /* شاشة تسجيل الدخول */
          <div className="flex-1 flex items-center justify-center p-6 sm:p-10 overflow-y-auto">
            <form
              id="admin-login-form"
              onSubmit={handleLogin}
              className="w-full max-w-md bg-[#181410] border border-[#facc15]/25 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl"
            >
              <div className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#facc15]/15 border border-[#facc15]/35 flex items-center justify-center text-[#facc15] mx-auto mb-3">
                  <Lock className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#faf6ef]">
                  تسجيل الدخول
                </h3>
                <p className="text-xs text-[#c2b7a3] mt-1">
                  أدخل اسم المستخدم وكلمة المرور لعرض الطلبات الواردة من الموقع
                </p>
              </div>

              <div>
                <label htmlFor="admin-username" className="block text-xs font-semibold text-[#c2b7a3] mb-1.5">
                  اسم المستخدم (User)
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#facc15]/80 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-username"
                    type="text"
                    dir="ltr"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="mb0"
                    className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#0b0a09] border border-[#f5ecda]/15 focus:border-[#facc15] text-[#faf6ef] text-sm text-left outline-none transition-colors"
                    autoFocus
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-xs font-semibold text-[#c2b7a3] mb-1.5">
                  كلمة المرور (Password)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#facc15]/80 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    type={showPass ? 'text' : 'password'}
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pr-10 pl-10 py-3 rounded-xl bg-[#0b0a09] border border-[#f5ecda]/15 focus:border-[#facc15] text-[#faf6ef] text-sm text-left outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c2b7a3] hover:text-[#facc15] cursor-pointer"
                    aria-label="إظهار أو إخفاء كلمة المرور"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="text-xs text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-3.5 py-2.5">
                  {loginError}
                </p>
              )}

              <button
                id="admin-login-submit"
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#facc15] hover:bg-[#fde047] text-[#0b0a09] font-extrabold text-sm transition-colors shadow-lg shadow-[#facc15]/15 cursor-pointer"
              >
                دخول إلى لوحة الطلبات
              </button>
            </form>
          </div>
        ) : (
          /* لوحة الطلبات */
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* إحصائيات سريعة */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#181410] border border-[#f5ecda]/10">
                <p className="text-xs text-[#c2b7a3]">إجمالي الطلبات</p>
                <p className="text-2xl font-extrabold text-[#faf6ef] mt-1 tabular-nums">{stats.total}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#181410] border border-[#facc15]/30">
                <p className="text-xs text-[#facc15]">طلبات جديدة</p>
                <p className="text-2xl font-extrabold text-[#facc15] mt-1 tabular-nums">{stats.newCount}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#181410] border border-sky-500/25">
                <p className="text-xs text-sky-300">قيد التحضير</p>
                <p className="text-2xl font-extrabold text-sky-300 mt-1 tabular-nums">{stats.preparingCount}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#181410] border border-emerald-500/25">
                <p className="text-xs text-emerald-300">إجمالي المبيعات</p>
                <p className="text-2xl font-extrabold text-emerald-300 mt-1 tabular-nums">
                  {stats.revenue} <span className="text-xs font-semibold">ج.م</span>
                </p>
              </div>
            </div>

            {/* فلاتر الحالة */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-[#facc15] text-[#0b0a09] border-[#facc15]'
                    : 'bg-[#181410] text-[#c2b7a3] border-[#f5ecda]/10 hover:border-[#facc15]/40'
                }`}
              >
                الكل ({orders.length})
              </button>
              {ORDER_STATUSES.map((st) => {
                const count = orders.filter((o) => o.status === st.id).length;
                const active = statusFilter === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStatusFilter(st.id)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#facc15] text-[#0b0a09] border-[#facc15]'
                        : 'bg-[#181410] text-[#c2b7a3] border-[#f5ecda]/10 hover:border-[#facc15]/40'
                    }`}
                  >
                    {st.label} ({count})
                  </button>
                );
              })}
            </div>

            {/* قائمة الطلبات */}
            {filteredOrders.length === 0 ? (
              <div className="text-center py-14 px-4 rounded-3xl bg-[#181410] border border-[#f5ecda]/10">
                <ClipboardList className="w-11 h-11 text-[#facc15]/60 mx-auto mb-3" />
                <h3 className="font-display text-xl font-bold text-[#faf6ef] mb-1">
                  لا توجد طلبات في هذا القسم حالياً
                </h3>
                <p className="text-xs text-[#c2b7a3]">
                  أي أوردر يتم طلبه من سلة الموقع سيظهر هنا تلقائياً فوراً.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => {
                  const stMeta =
                    ORDER_STATUSES.find((s) => s.id === order.status) || ORDER_STATUSES[0];
                  return (
                    <div
                      key={order.id}
                      className="p-5 rounded-2xl bg-[#181410] border border-[#f5ecda]/10 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f5ecda]/8">
                        <div className="flex items-center gap-3">
                          <span className="font-brand text-base font-bold text-[#facc15]" dir="ltr">
                            #{order.id}
                          </span>
                          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${stMeta.color}`}>
                            {stMeta.label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#c2b7a3]">
                            {order.orderType === 'delivery' ? (
                              <>
                                <Truck className="w-3.5 h-3.5 text-[#facc15]" />
                                <span>توصيل</span>
                              </>
                            ) : (
                              <>
                                <Store className="w-3.5 h-3.5 text-[#facc15]" />
                                <span>استلام من الفرع</span>
                              </>
                            )}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1 text-xs text-[#8e8372]">
                            <Clock className="w-3.5 h-3.5" />
                            {new Date(order.createdAt).toLocaleString('ar-EG', {
                              hour: '2-digit',
                              minute: '2-digit',
                              day: 'numeric',
                              month: 'short',
                            })}
                          </span>
                          <button
                            type="button"
                            onClick={() => setOrders(deleteOrder(order.id))}
                            aria-label="حذف الطلب"
                            className="p-1.5 rounded-lg text-[#8e8372] hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* بيانات العميل والأصناف */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-5 space-y-2 text-sm">
                          <p className="font-bold text-[#faf6ef]">{order.customerName}</p>
                          <p className="flex items-center gap-2 text-[#c2b7a3] text-xs">
                            <Phone className="w-3.5 h-3.5 text-[#facc15]" />
                            <span dir="ltr">{order.phone}</span>
                          </p>
                          {order.address && (
                            <p className="flex items-start gap-2 text-[#c2b7a3] text-xs">
                              <MapPin className="w-3.5 h-3.5 text-[#facc15] shrink-0 mt-0.5" />
                              <span>{order.address}</span>
                            </p>
                          )}
                          {order.notes && (
                            <p className="text-xs text-[#facc15]/90 bg-[#facc15]/10 px-3 py-1.5 rounded-lg">
                              ملاحظات: {order.notes}
                            </p>
                          )}
                        </div>

                        <div className="md:col-span-7 bg-[#0b0a09]/70 rounded-xl p-3.5 space-y-2">
                          {order.items?.map((item, i) => (
                            <div
                              key={`${order.id}-${i}`}
                              className="flex items-center justify-between text-xs text-[#faf6ef]"
                            >
                              <span>
                                {item.name} <span className="text-[#facc15] font-bold">× {item.quantity}</span>
                              </span>
                              <span className="text-[#c2b7a3] tabular-nums">
                                {item.price * item.quantity} ج.م
                              </span>
                            </div>
                          ))}
                          <div className="pt-2 border-t border-[#f5ecda]/10 flex items-center justify-between font-bold text-sm">
                            <span className="text-[#faf6ef]">الإجمالي</span>
                            <span className="text-[#facc15] tabular-nums">{order.total} ج.م</span>
                          </div>
                        </div>
                      </div>

                      {/* أزرار القبول والرفض وتغيير الحالة */}
                      {pendingStatusChange?.orderId === order.id ? (
                        <div className="p-3 rounded-xl bg-[#0b0a09] border border-[#facc15]/40 flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs font-bold text-[#faf6ef]">
                            هل أنت متأكد من تغيير حالة الطلب <span dir="ltr" className="text-[#facc15]">#{order.id}</span> إلى{' '}
                            <span className="text-[#facc15]">&quot;{pendingStatusChange.label}&quot;</span>؟
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setOrders(updateOrderStatus(order.id, pendingStatusChange.status));
                                setPendingStatusChange(null);
                              }}
                              className="px-3.5 py-1.5 rounded-lg bg-[#facc15] hover:bg-[#fde047] text-[#0b0a09] text-xs font-extrabold transition-colors cursor-pointer"
                            >
                              نعم، تأكيد
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingStatusChange(null)}
                              className="px-3.5 py-1.5 rounded-lg bg-[#181410] text-[#c2b7a3] hover:text-[#faf6ef] border border-[#f5ecda]/15 text-xs font-bold transition-colors cursor-pointer"
                            >
                              إلغاء
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setPendingStatusChange({ orderId: order.id, status: 'accepted', label: 'مقبول' })}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/40 transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>قبول الطلب</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingStatusChange({ orderId: order.id, status: 'rejected', label: 'مرفوض' })}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 text-xs font-bold border border-red-500/40 transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>رفض الطلب</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingStatusChange({ orderId: order.id, status: 'preparing', label: 'قيد التحضير' })}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-xs font-bold border border-sky-500/30 transition-colors cursor-pointer"
                          >
                            <ChefHat className="w-3.5 h-3.5" />
                            <span>قيد التحضير</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingStatusChange({ orderId: order.id, status: 'ready', label: 'جاهز' })}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/15 hover:bg-teal-500/25 text-teal-300 text-xs font-bold border border-teal-500/30 transition-colors cursor-pointer"
                          >
                            <PackageCheck className="w-3.5 h-3.5" />
                            <span>جاهز</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingStatusChange({ orderId: order.id, status: 'completed', label: 'مكتمل' })}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-500/15 hover:bg-zinc-500/25 text-zinc-200 text-xs font-bold border border-zinc-500/30 transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>مكتمل</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
