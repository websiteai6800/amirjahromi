import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import TextEditor from '../components/admin/TextEditor.jsx';
import CollectionEditor from '../components/admin/CollectionEditor.jsx';
import MessagesPanel from '../components/admin/MessagesPanel.jsx';
import { api } from '../lib/api.js';
import { useSite } from '../lib/site.jsx';
import { usePageMeta } from '../lib/usePageMeta.js';

const TABS = [
  { id: 'messages', label: 'پیام‌های تماس', icon: 'inbox' },
  { id: 'hero', label: 'بخش هدر', icon: 'text' },
  { id: 'services', label: 'خدمات', icon: 'building' },
  { id: 'projects', label: 'پروژه‌ها', icon: 'image' },
  { id: 'managers', label: 'مدیران', icon: 'users' },
  { id: 'why', label: 'چرا پاسازو', icon: 'shield' },
  { id: 'cta', label: 'بنر دعوت', icon: 'sparkle' },
  { id: 'settings', label: 'تنظیمات سایت', icon: 'edit' },
];

const HERO_SCHEMA = [
  { key: 'kicker', label: 'برچسب بالای عنوان' },
  { key: 'title', label: 'عنوان اصلی' },
  { key: 'subtitle', label: 'شعار اصلی' },
  { key: 'description', label: 'متن معرفی', type: 'textarea' },
  { key: 'ctaLabel', label: 'متن دکمه' },
  { key: 'ctaHref', label: 'لینک دکمه' },
  { key: 'slides', label: 'اسلایدهای تصویری', type: 'imagelist' },
];

const WHY_SCHEMA = [
  { key: 'title', label: 'عنوان بخش' },
  { key: 'description', label: 'توضیح کوتاه', type: 'textarea' },
  { key: 'image', label: 'تصویر بخش', type: 'image' },
  { key: 'items', label: 'مزیت‌ها', type: 'list' },
];

const CTA_SCHEMA = [
  { key: 'title', label: 'عنوان بنر' },
  { key: 'text', label: 'متن بنر', type: 'textarea' },
  { key: 'buttonLabel', label: 'متن دکمه' },
  { key: 'buttonHref', label: 'لینک دکمه' },
];

const SERVICE_FIELDS = [
  { key: 'title', label: 'عنوان خدمت' },
  {
    key: 'icon',
    label: 'آیکون',
    type: 'select',
    options: [
      { value: 'building', label: 'ساختمان / کسب‌وکار' },
      { value: 'crm', label: 'مشتریان / CRM' },
      { value: 'panorama', label: 'پانوراما ۳۶۰' },
      { value: 'sales', label: 'فروش و بازاریابی' },
    ],
  },
  { key: 'description', label: 'توضیحات', type: 'textarea' },
  { key: 'features', label: 'ویژگی‌ها', type: 'list' },
];

const PROJECT_FIELDS = [
  { key: 'title', label: 'نام پروژه' },
  { key: 'city', label: 'شهر' },
  { key: 'year', label: 'سال' },
  { key: 'image', label: 'تصویر پروژه', type: 'image' },
  { key: 'description', label: 'توضیحات', type: 'textarea' },
  { key: 'kpiLabel', label: 'برچسب شاخص' },
  { key: 'kpiValue', label: 'مقدار شاخص' },
  { key: 'stats', label: 'آمار پروژه', type: 'pairs' },
  { key: 'features', label: 'ویژگی‌ها', type: 'list' },
];

const MANAGER_FIELDS = [
  { key: 'name', label: 'نام و نام خانوادگی' },
  { key: 'role', label: 'عنوان شغلی' },
  { key: 'mall', label: 'پاساژ تحت مدیریت' },
  { key: 'city', label: 'شهر' },
  { key: 'photo', label: 'تصویر', type: 'image' },
];

function AdminLogin({ onSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/api/admin/login', { method: 'POST', body: { password } });
      onSuccess();
    } catch (err) {
      setError(err.message || 'ورود ناموفق بود.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login__card">
        <Logo />
        <h1>ورود به پنل مدیریت</h1>
        <p>برای ویرایش محتوای سایت، رمز عبور مدیریت را وارد کنید.</p>
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="admin-password">رمز عبور</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          {error ? (
            <p className="admin-error" role="alert">
              {error}
            </p>
          ) : null}
          <button type="submit" className="btn btn--primary" disabled={busy}>
            {busy ? 'در حال ورود…' : 'ورود'}
          </button>
        </form>
        <Link to="/">بازگشت به سایت</Link>
      </div>
    </div>
  );
}

export default function Admin() {
  usePageMeta('پنل مدیریت');
  const { content, reload } = useSite();
  const [auth, setAuth] = useState(null);
  const [tab, setTab] = useState('messages');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    api('/api/admin/me')
      .then((data) => setAuth(Boolean(data.authenticated)))
      .catch(() => setAuth(false));
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const onSaved = async (message) => {
    setNotice(message);
    await reload();
  };

  const logout = async () => {
    try {
      await api('/api/admin/logout', { method: 'POST' });
    } finally {
      setAuth(false);
    }
  };

  if (auth === null) {
    return (
      <div className="admin-login">
        <p className="admin-empty">در حال بررسی دسترسی…</p>
      </div>
    );
  }

  if (!auth) {
    return <AdminLogin onSuccess={() => setAuth(true)} />;
  }

  const settingsSchema = [
    { key: 'brand.name', label: 'نام برند' },
    { key: 'brand.tagline', label: 'شعار برند' },
    { key: 'brand.intro', label: 'معرفی برند', type: 'textarea' },
    { key: 'contact.phone', label: 'تلفن' },
    { key: 'contact.email', label: 'ایمیل' },
    { key: 'contact.address', label: 'نشانی', type: 'textarea' },
    { key: 'contact.hours', label: 'ساعات کاری' },
    { key: 'copyright', label: 'متن کپی‌رایت', type: 'textarea' },
    ...content.settings.social.map((item, index) => ({
      key: `social.${index}.url`,
      label: `لینک ${item.label}`,
    })),
  ];

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <Link to="/" className="admin__brand" aria-label="پاسازو">
          <Logo variant="light" showTagline={false} />
        </Link>
        <nav aria-label="بخش‌های پنل مدیریت">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? 'is-active' : ''}
              onClick={() => setTab(item.id)}
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="admin__sidebar-foot">
          <Link to="/">
            <Icon name="external" size={16} />
            مشاهده سایت
          </Link>
          <button type="button" onClick={logout}>
            <Icon name="logout" size={16} />
            خروج از حساب
          </button>
        </div>
      </aside>

      <div className="admin__content">
        <header className="admin__topbar">
          <h1>{TABS.find((item) => item.id === tab)?.label}</h1>
          <span>مدیر سایت</span>
        </header>

        {notice ? (
          <div className="admin-toast" role="status">
            {notice}
          </div>
        ) : null}

        {tab === 'messages' ? <MessagesPanel /> : null}

        {tab === 'hero' ? (
          <TextEditor
            title="بخش هدر سایت"
            hint="عنوان، شعار، متن معرفی و اسلایدهای تصویری بالای صفحه اصلی."
            contentKey="hero"
            data={content.hero}
            schema={HERO_SCHEMA}
            onSaved={onSaved}
          />
        ) : null}

        {tab === 'services' ? (
          <CollectionEditor
            title="خدمات"
            hint="کارت‌های خدمات در صفحه اصلی و فهرست خدمات."
            collection="services"
            items={content.services}
            fields={SERVICE_FIELDS}
            titleKey="title"
            onSaved={onSaved}
          />
        ) : null}

        {tab === 'projects' ? (
          <CollectionEditor
            title="پروژه‌ها"
            hint="پروژه‌های موفق، تصاویر و شاخص‌های هر پروژه."
            collection="projects"
            items={content.projects}
            fields={PROJECT_FIELDS}
            titleKey="title"
            onSaved={onSaved}
          />
        ) : null}

        {tab === 'managers' ? (
          <CollectionEditor
            title="مدیران"
            hint="کارت‌های مدیران موفق در صفحه اصلی و درباره ما."
            collection="managers"
            items={content.managers}
            fields={MANAGER_FIELDS}
            titleKey="name"
            onSaved={onSaved}
          />
        ) : null}

        {tab === 'why' ? (
          <TextEditor
            title="چرا پاسازو؟"
            hint="بخش مزیت‌های پاسازو در پایین صفحه اصلی."
            contentKey="why"
            data={content.why}
            schema={WHY_SCHEMA}
            onSaved={onSaved}
          />
        ) : null}

        {tab === 'cta' ? (
          <TextEditor
            title="بنر دعوت به همکاری"
            hint="بنر بنفش پایین صفحه اصلی."
            contentKey="cta"
            data={content.cta}
            schema={CTA_SCHEMA}
            onSaved={onSaved}
          />
        ) : null}

        {tab === 'settings' ? (
          <TextEditor
            title="تنظیمات سایت"
            hint="نام برند، اطلاعات تماس و شبکه‌های اجتماعی."
            contentKey="settings"
            data={content.settings}
            schema={settingsSchema}
            onSaved={onSaved}
          />
        ) : null}
      </div>
    </div>
  );
}
