import { useEffect, useState } from 'react';
import { api } from '../../lib/api.js';
import FieldControl from './fields.jsx';
import Icon from '../Icon.jsx';

function newId(prefix) {
  const random =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${random}`;
}

export default function CollectionEditor({ title, hint, collection, items, fields, titleKey, onSaved }) {
  const [draft, setDraft] = useState(items);
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setDraft(items);
    setSelectedId((current) => (items.some((item) => item.id === current) ? current : items[0]?.id ?? null));
  }, [items]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(items);
  const selected = draft.find((item) => item.id === selectedId) ?? draft[0];

  const patchSelected = (key, value) =>
    setDraft((prev) => prev.map((item) => (item.id === selected.id ? { ...item, [key]: value } : item)));

  const addItem = () => {
    const template = fields.reduce((acc, field) => {
      acc[field.key] = field.type === 'list' || field.type === 'pairs' || field.type === 'imagelist' ? [] : '';
      return acc;
    }, { id: newId(collection.slice(0, 3)) });
    setDraft((prev) => [...prev, template]);
    setSelectedId(template.id);
  };

  const removeSelected = () => {
    if (!selected) return;
    const next = draft.filter((item) => item.id !== selected.id);
    setDraft(next);
    setSelectedId(next[0]?.id ?? null);
  };

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      await api(`/api/admin/content/${collection}`, { method: 'PUT', body: draft });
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
        <div className="admin-panel__actions">
          <button type="button" className="btn btn--ghost btn--sm" onClick={addItem}>
            <Icon name="plus" size={16} />
            افزودن
          </button>
          <button type="button" className="btn btn--primary btn--sm" onClick={save} disabled={!dirty || saving}>
            <Icon name="check" size={16} />
            {saving ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
          </button>
        </div>
      </div>

      <div className="admin-split">
        <ul className="admin-list">
          {draft.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={item.id === selected?.id ? 'is-active' : ''}
                onClick={() => setSelectedId(item.id)}
              >
                <span>{item[titleKey] || 'بدون عنوان'}</span>
                <Icon name="chevronLeft" size={16} />
              </button>
            </li>
          ))}
        </ul>

        <div className="admin-form admin-form--single">
          {selected ? (
            <>
              {fields.map((field) => (
                <FieldControl
                  key={field.key}
                  field={field}
                  value={selected[field.key]}
                  onChange={(next) => patchSelected(field.key, next)}
                />
              ))}
              <button type="button" className="admin-danger" onClick={removeSelected}>
                <Icon name="trash" size={16} />
                حذف این مورد
              </button>
            </>
          ) : (
            <p className="admin-empty">موردی وجود ندارد. با دکمه «افزودن» یک مورد جدید بسازید.</p>
          )}
        </div>
      </div>

      {error ? <p className="admin-error">{error}</p> : null}
    </div>
  );
}
