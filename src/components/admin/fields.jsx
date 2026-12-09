import Icon from '../Icon.jsx';
import ImageField from './ImageField.jsx';

export function getPath(object, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), object);
}

export function setPath(object, path, value) {
  const keys = path.split('.');
  const clone = JSON.parse(JSON.stringify(object ?? {}));
  let cursor = clone;
  keys.slice(0, -1).forEach((key) => {
    if (typeof cursor[key] !== 'object' || cursor[key] === null) cursor[key] = {};
    cursor = cursor[key];
  });
  cursor[keys[keys.length - 1]] = value;
  return clone;
}

function ListInput({ value = [], onChange, placeholder }) {
  return (
    <div className="list-input">
      {value.map((item, index) => (
        <div className="list-input__row" key={index}>
          <input
            type="text"
            value={item}
            placeholder={placeholder}
            onChange={(event) =>
              onChange(value.map((entry, entryIndex) => (entryIndex === index ? event.target.value : entry)))
            }
          />
          <button
            type="button"
            className="list-input__remove"
            onClick={() => onChange(value.filter((_, entryIndex) => entryIndex !== index))}
            aria-label="حذف مورد"
          >
            <Icon name="trash" size={16} />
          </button>
        </div>
      ))}
      <button type="button" className="list-input__add" onClick={() => onChange([...value, ''])}>
        <Icon name="plus" size={16} />
        افزودن مورد
      </button>
    </div>
  );
}

function PairsInput({ value = [], onChange }) {
  const patch = (index, field, next) =>
    onChange(value.map((row, rowIndex) => (rowIndex === index ? { ...row, [field]: next } : row)));

  return (
    <div className="list-input">
      {value.map((row, index) => (
        <div className="list-input__row list-input__row--pair" key={index}>
          <input type="text" value={row.label} placeholder="برچسب" onChange={(event) => patch(index, 'label', event.target.value)} />
          <input type="text" value={row.value} placeholder="مقدار" onChange={(event) => patch(index, 'value', event.target.value)} />
          <button
            type="button"
            className="list-input__remove"
            onClick={() => onChange(value.filter((_, rowIndex) => rowIndex !== index))}
            aria-label="حذف ردیف"
          >
            <Icon name="trash" size={16} />
          </button>
        </div>
      ))}
      <button type="button" className="list-input__add" onClick={() => onChange([...value, { label: '', value: '' }])}>
        <Icon name="plus" size={16} />
        افزودن ردیف
      </button>
    </div>
  );
}

function ImageListInput({ value = [], onChange }) {
  const patch = (index, field, next) =>
    onChange(value.map((row, rowIndex) => (rowIndex === index ? { ...row, [field]: next } : row)));

  return (
    <div className="list-input">
      {value.map((row, index) => (
        <div className="image-list__row" key={index}>
          <ImageField value={row.image} onChange={(next) => patch(index, 'image', next)} />
          <input
            type="text"
            value={row.alt}
            placeholder="توضیح تصویر برای دسترس‌پذیری"
            onChange={(event) => patch(index, 'alt', event.target.value)}
          />
          <button
            type="button"
            className="list-input__remove"
            onClick={() => onChange(value.filter((_, rowIndex) => rowIndex !== index))}
            aria-label="حذف اسلاید"
          >
            <Icon name="trash" size={16} />
          </button>
        </div>
      ))}
      <button type="button" className="list-input__add" onClick={() => onChange([...value, { image: '', alt: '' }])}>
        <Icon name="plus" size={16} />
        افزودن اسلاید
      </button>
    </div>
  );
}

export default function FieldControl({ field, value, onChange }) {
  const id = `field-${field.key.replace(/\./g, '-')}`;

  return (
    <div className={`field${field.type === 'textarea' ? ' field--wide' : ''}`}>
      <label htmlFor={id}>{field.label}</label>

      {field.type === 'textarea' ? (
        <textarea id={id} rows={4} value={value ?? ''} onChange={(event) => onChange(event.target.value)} />
      ) : field.type === 'select' ? (
        <select id={id} value={value ?? ''} onChange={(event) => onChange(event.target.value)}>
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : field.type === 'image' ? (
        <ImageField value={value} onChange={onChange} />
      ) : field.type === 'list' ? (
        <ListInput value={value} onChange={onChange} placeholder={field.placeholder} />
      ) : field.type === 'pairs' ? (
        <PairsInput value={value} onChange={onChange} />
      ) : field.type === 'imagelist' ? (
        <ImageListInput value={value} onChange={onChange} />
      ) : (
        <input id={id} type="text" value={value ?? ''} onChange={(event) => onChange(event.target.value)} />
      )}
    </div>
  );
}
