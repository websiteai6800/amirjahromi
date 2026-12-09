import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from './api.js';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [content, setContent] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api('/api/site');
      setContent(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'بارگذاری اطلاعات سایت ناموفق بود.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <div className="boot" role="status" aria-live="polite">
        <div className="boot__mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p>در حال آماده‌سازی پاسازو…</p>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="boot boot--error" role="alert">
        <h1>ارتباط با سرور برقرار نشد</h1>
        <p>{error}</p>
        <button className="btn btn--primary" type="button" onClick={load}>
          تلاش دوباره
        </button>
      </div>
    );
  }

  return <SiteContext.Provider value={{ content, reload: load }}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
