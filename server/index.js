import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { readDb, writeDb } from './db.js';
import { checkPassword, createToken, verifyToken, COOKIE_NAME, cookieOptions } from './auth.js';

const app = express();
const PORT = Number(process.env.PORT || 4000);
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });
app.disable('x-powered-by');
app.use(express.json({ limit: '8mb' }));

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

const CONTENT_KEYS = ['settings', 'hero', 'services', 'projects', 'managers', 'why', 'cta'];

function publicSite(db) {
  const { submissions, ...rest } = db;
  return rest;
}

function isAdmin(req) {
  return verifyToken(req.cookies?.[COOKIE_NAME]);
}

function requireAdmin(req, res, next) {
  if (!isAdmin(req)) return res.status(401).json({ error: 'دسترسی غیرمجاز' });
  next();
}

function parseCookies(header = '') {
  return header.split(';').reduce((acc, part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      acc[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
    return acc;
  }, {});
}

app.use((req, _res, next) => {
  req.cookies = parseCookies(req.headers.cookie || '');
  next();
});

/* ------------------------------------------------------------------ */
/* public api                                                          */
/* ------------------------------------------------------------------ */

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.get('/api/site', (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json(publicSite(readDb()));
});

app.post('/api/contact', (req, res) => {
  const { name = '', phone = '', email = '', subject = '', message = '', company = '' } = req.body || {};

  if (company) return res.json({ ok: true }); // honeypot

  const errors = {};
  if (String(name).trim().length < 2) errors.name = 'نام و نام خانوادگی را کامل وارد کنید.';
  if (!/^[0-9+\-\s()\u06F0-\u06F9]{7,}$/.test(String(phone).trim()))
    errors.phone = 'شماره تماس معتبر وارد کنید.';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim()))
    errors.email = 'ایمیل وارد شده معتبر نیست.';
  if (String(message).trim().length < 10) errors.message = 'متن پیام باید حداقل ۱۰ کاراکتر باشد.';

  if (Object.keys(errors).length) return res.status(422).json({ errors });

  const db = readDb();
  const entry = {
    id: crypto.randomUUID(),
    name: String(name).trim().slice(0, 80),
    phone: String(phone).trim().slice(0, 30),
    email: String(email).trim().slice(0, 120),
    subject: String(subject).trim().slice(0, 120),
    message: String(message).trim().slice(0, 2000),
    createdAt: new Date().toISOString(),
    read: false,
  };
  db.submissions.unshift(entry);
  writeDb(db);
  res.status(201).json({ ok: true, id: entry.id });
});

/* ------------------------------------------------------------------ */
/* auth                                                                */
/* ------------------------------------------------------------------ */

const attempts = new Map();

app.post('/api/admin/login', (req, res) => {
  const ip = req.ip || 'unknown';
  const record = attempts.get(ip) || { count: 0, first: Date.now() };
  if (Date.now() - record.first > 15 * 60 * 1000) {
    record.count = 0;
    record.first = Date.now();
  }
  if (record.count >= 12) {
    return res.status(429).json({ error: 'تلاش‌های ناموفق زیاد بود. چند دقیقه بعد دوباره امتحان کنید.' });
  }
  if (!checkPassword(req.body?.password)) {
    record.count += 1;
    attempts.set(ip, record);
    return res.status(401).json({ error: 'رمز عبور نادرست است.' });
  }
  attempts.delete(ip);
  res.cookie(COOKIE_NAME, createToken(), cookieOptions);
  res.json({ ok: true });
});

app.post('/api/admin/logout', (_req, res) => {
  res.clearCookie(COOKIE_NAME, { path: '/' });
  res.json({ ok: true });
});

app.get('/api/admin/me', (req, res) => {
  res.json({ authenticated: isAdmin(req) });
});

/* ------------------------------------------------------------------ */
/* admin content                                                       */
/* ------------------------------------------------------------------ */

app.get('/api/admin/submissions', requireAdmin, (_req, res) => {
  res.json(readDb().submissions);
});

app.patch('/api/admin/submissions/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const item = db.submissions.find((s) => s.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'پیام یافت نشد' });
  item.read = Boolean(req.body?.read);
  writeDb(db);
  res.json(item);
});

app.delete('/api/admin/submissions/:id', requireAdmin, (req, res) => {
  const db = readDb();
  db.submissions = db.submissions.filter((s) => s.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.put('/api/admin/content/:key', requireAdmin, (req, res) => {
  const { key } = req.params;
  if (!CONTENT_KEYS.includes(key)) return res.status(400).json({ error: 'بخش نامعتبر است' });
  const db = readDb();
  db[key] = req.body;
  writeDb(db);
  res.json({ ok: true, data: db[key] });
});

app.post('/api/admin/upload', requireAdmin, (req, res) => {
  const { dataUrl, name = 'image' } = req.body || {};
  const match = /^data:image\/(png|jpe?g|webp|avif);base64,(.+)$/.exec(String(dataUrl || ''));
  if (!match) return res.status(400).json({ error: 'فایل تصویر معتبر نیست' });
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 6 * 1024 * 1024) return res.status(413).json({ error: 'حجم تصویر بیش از ۶ مگابایت است' });
  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const safe = String(name).replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9-_]/g, '').slice(0, 40) || 'image';
  const filename = `${Date.now()}-${safe}-${crypto.randomBytes(3).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);
  res.status(201).json({ url: `/uploads/${filename}` });
});

/* ------------------------------------------------------------------ */
/* static + errors                                                     */
/* ------------------------------------------------------------------ */

app.use(
  '/uploads',
  express.static(UPLOAD_DIR, { maxAge: '7d', fallthrough: true })
);

app.use('/api', (_req, res) => res.status(404).json({ error: 'مسیر یافت نشد' }));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Pasazoo API listening on http://0.0.0.0:${PORT}`);
});
