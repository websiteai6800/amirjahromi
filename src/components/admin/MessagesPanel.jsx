import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api.js';
import Icon from '../Icon.jsx';

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
  } catch {
    return value;
  }
}

export default function MessagesPanel() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api('/api/admin/submissions');
      setItems(data);
      setError('');
    } catch (err) {
      setError(err.message || 'دریافت پیام‌ها ناموفق بود.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggleRead = async (item) => {
    const next = !item.read;
    setItems((prev) => prev.map((entry) => (entry.id === item.id ? { ...entry, read: next } : entry)));
    try {
      await api(`/api/admin/submissions/${item.id}`, { method: 'PATCH', body: { read: next } });
    } catch {
      load();
    }
  };

  const remove = async (item) => {
    setItems((prev) => prev.filter((entry) => entry.id !== item.id));
    try {
      await api(`/api/admin/submissions/${item.id}`, { method: 'DELETE' });
    } catch {
      load();
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2>پیام‌های فرم تماس</h2>
          <p>درخواست‌هایی که از فرم تماس سایت ثبت شده‌اند.</p>
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={load}>
          <Icon name="chart" size={16} />
          به‌روزرسانی
        </button>
      </div>

      {error ? <p className="admin-error">{error}</p> : null}
      {loading ? <p className="admin-empty">در حال بارگذاری…</p> : null}

      {!loading && items.length === 0 ? <p className="admin-empty">هنوز پیامی ثبت نشده است.</p> : null}

      <ul className="message-list">
        {items.map((item) => (
          <li key={item.id} className={`message-card${item.read ? ' is-read' : ''}`}>
            <div className="message-card__head">
              <div>
                <strong>{item.name}</strong>
                <span className="message-card__date">{formatDate(item.createdAt)}</span>
              </div>
              <div className="message-card__actions">
                <button type="button" onClick={() => toggleRead(item)}>
                  {item.read ? 'علامت‌گذاری به‌عنوان خوانده‌نشده' : 'خوانده شد'}
                </button>
                <button type="button" className="is-danger" onClick={() => remove(item)} aria-label="حذف پیام">
                  <Icon name="trash" size={16} />
                </button>
              </div>
            </div>
            <div className="message-card__meta">
              <span dir="ltr">{item.phone}</span>
              {item.email ? <span dir="ltr">{item.email}</span> : null}
              {item.subject ? <span>{item.subject}</span> : null}
            </div>
            <p className="message-card__body">{item.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
