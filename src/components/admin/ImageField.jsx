import { useRef, useState } from 'react';
import Icon from '../Icon.jsx';
import { api } from '../../lib/api.js';

export default function ImageField({ value, onChange }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('فقط فایل تصویری مجاز است.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('حجم تصویر باید کمتر از ۵ مگابایت باشد.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const result = await api('/api/admin/upload', { method: 'POST', body: { dataUrl, name: file.name } });
      onChange(result.url);
    } catch (err) {
      setError(err.message || 'بارگذاری تصویر ناموفق بود.');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="image-field">
      <div className="image-field__preview">
        {value ? <img src={value} alt="پیش‌نمایش تصویر" /> : <span>بدون تصویر</span>}
      </div>
      <div className="image-field__controls">
        <input
          type="text"
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          placeholder="/images/example.jpg"
          dir="ltr"
          aria-label="نشانی تصویر"
        />
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => inputRef.current?.click()} disabled={busy}>
          <Icon name="image" size={16} />
          {busy ? 'در حال بارگذاری…' : 'بارگذاری تصویر'}
        </button>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={onFile} />
        {error ? <span className="field__error">{error}</span> : null}
      </div>
    </div>
  );
}
