/**
 * مخزن الطلبات المشترك (متصل بالباك اند عند توفره، مع حفظ محلي تلقائي كبديل)
 */

const ORDERS_STORAGE_KEY = 'java_zone_orders_v1';
const CHANNEL_NAME = 'java_zone_orders_channel';
const API_BASE = import.meta.env.VITE_API_URL || '';

export const ORDER_STATUSES = [
  { id: 'pending', label: 'قيد الانتظار', color: 'bg-[#facc15]/20 text-[#facc15] border-[#facc15]/40' },
  { id: 'accepted', label: 'مقبول', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
  { id: 'rejected', label: 'مرفوض', color: 'bg-red-500/20 text-red-300 border-red-500/40' },
  { id: 'preparing', label: 'قيد التحضير', color: 'bg-sky-500/20 text-sky-300 border-sky-500/40' },
  { id: 'ready', label: 'جاهز', color: 'bg-teal-500/20 text-teal-300 border-teal-500/40' },
  { id: 'completed', label: 'مكتمل', color: 'bg-zinc-500/20 text-zinc-300 border-zinc-500/40' },
];

export function getOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAndNotify(orders) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type: 'ORDERS_UPDATED', orders });
      ch.close();
    }
    window.dispatchEvent(new CustomEvent('java-zone-orders-updated', { detail: orders }));
  } catch {
    // ignore storage errors
  }
}

export async function syncOrdersFromServer() {
  if (!API_BASE) return getOrders();
  try {
    const res = await fetch(`${API_BASE}/api/orders`);
    if (res.ok) {
      const data = await res.json();
      saveAndNotify(data);
      return data;
    }
  } catch {
    // fallback to localStorage
  }
  return getOrders();
}

export function addOrder(orderData) {
  const current = getOrders();
  const nextNumber = 1001 + current.length;
  const newOrder = {
    id: `JZ-${nextNumber}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
    ...orderData,
  };
  const updated = [newOrder, ...current];
  saveAndNotify(updated);

  if (API_BASE) {
    fetch(`${API_BASE}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    })
      .then((r) => (r.ok ? syncOrdersFromServer() : null))
      .catch(() => {});
  }

  return newOrder;
}

export function updateOrderStatus(orderId, status) {
  const updated = getOrders().map((o) =>
    o.id === orderId ? { ...o, status } : o
  );
  saveAndNotify(updated);

  if (API_BASE) {
    fetch(`${API_BASE}/api/orders/${encodeURIComponent(orderId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }).catch(() => {});
  }

  return updated;
}

export function deleteOrder(orderId) {
  const updated = getOrders().filter((o) => o.id !== orderId);
  saveAndNotify(updated);

  if (API_BASE) {
    fetch(`${API_BASE}/api/orders/${encodeURIComponent(orderId)}`, {
      method: 'DELETE',
    }).catch(() => {});
  }

  return updated;
}

export function subscribeToOrders(callback) {
  const onStorage = (e) => {
    if (e.key === ORDERS_STORAGE_KEY) {
      callback(getOrders());
    }
  };
  const onCustom = (e) => {
    callback(e.detail || getOrders());
  };

  let ch = null;
  if (typeof BroadcastChannel !== 'undefined') {
    ch = new BroadcastChannel(CHANNEL_NAME);
    ch.onmessage = (e) => {
      if (e.data?.type === 'ORDERS_UPDATED') {
        callback(e.data.orders || getOrders());
      }
    };
  }

  window.addEventListener('storage', onStorage);
  window.addEventListener('java-zone-orders-updated', onCustom);

  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('java-zone-orders-updated', onCustom);
    if (ch) ch.close();
  };
}
