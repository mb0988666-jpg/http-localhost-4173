const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'orders.json');

const ADMIN_USER = process.env.ADMIN_USER || 'mb0';
const ADMIN_PASS = process.env.ADMIN_PASS || 'mmbb0000';

app.use(cors());
app.use(express.json());

function readOrders() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeOrders(orders) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(orders, null, 2), 'utf8');
}

// فحص حالة السيرفر
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Java Zone Orders API' });
});

// تسجيل دخول الأدمن
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body || {};
  if (String(username || '').trim() === ADMIN_USER && password === ADMIN_PASS) {
    return res.json({ ok: true, user: ADMIN_USER });
  }
  return res.status(401).json({ ok: false, error: 'اسم المستخدم أو كلمة المرور غير صحيحة' });
});

// جلب جميع الطلبات
app.get('/api/orders', (_req, res) => {
  res.json(readOrders());
});

// إنشاء طلب جديد
app.post('/api/orders', (req, res) => {
  const orders = readOrders();
  const nextNumber = 1001 + orders.length;
  const newOrder = {
    id: `JZ-${nextNumber}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
    ...req.body,
  };
  const updated = [newOrder, ...orders];
  writeOrders(updated);
  res.status(201).json(newOrder);
});

// تحديث حالة الطلب (قبول / رفض / تحضير / جاهز / مكتمل)
app.patch('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};
  const orders = readOrders();
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: 'الطلب غير موجود' });
  }
  orders[idx] = { ...orders[idx], status };
  writeOrders(orders);
  res.json(orders[idx]);
});

// حذف طلب
app.delete('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const updated = readOrders().filter((o) => o.id !== id);
  writeOrders(updated);
  res.json({ ok: true });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Java Zone Backend running on http://0.0.0.0:${PORT}`);
});
