import { useEffect, useState } from 'react';
import { api } from '../../lib/api.js';
import FieldControl, { getPath, setPath } from './fields.jsx';
import Icon from '../Icon.jsx';

export default function TextEditor({ title, hint, contentKey, data, schema, onSaved }) {
  const [draft, setDraft] = useState(data);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setDraft(data);
  }, [data]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(data);

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      await api(`/api/admin/content/${contentKey}`, { method: 'PUT', body: draft });
      onSaved(`${title} با موفقیت ذخیره شد.`);
    } catch (err) {
      setError(err.message || 'ذخیره تغییرات ناموفق بود.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2>{title}</h2>
          {hint ? <p>{hint}</p> : null}
        </div>
        <button type="button" className="btn btn--primary btn--sm" onClick={save} disabled={!dirty || saving}>
          <Icon name="check" size={16} />
          {saving ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
        </button>
      </div>

      <div className="admin-form">
        {schema.map((field) => (
          <FieldControl
            key={field.key}
            field={field}
            value={getPath(draft, field.key)}
            onChange={(next) => setDraft((prev) => setPath(prev, field.key, next))}
          />
        ))}
      </div>

      {error ? <p className="admin-error">{error}</p> : null}
    </div>
  );
}
