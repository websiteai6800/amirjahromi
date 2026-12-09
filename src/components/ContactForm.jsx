import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { api } from '../lib/api.js';

const EMPTY = { name: '', phone: '', email: '', subject: '', message: '', company: '' };
const PHONE_RE = /^[0-9+\-\s()\u06F0-\u06F9]{7,}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  const update = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = 'نام و نام خانوادگی را کامل وارد کنید.';
    if (!PHONE_RE.test(values.phone.trim())) next.phone = 'شماره تماس معتبر وارد کنید.';
    if (values.email && !EMAIL_RE.test(values.email.trim())) next.email = 'ایمیل وارد شده معتبر نیست.';
    if (values.message.trim().length < 10) next.message = 'متن پیام باید حداقل ۱۰ کاراکتر باشد.';
    return next;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('sending');
    setServerError('');
    try {
      await api('/api/contact', { method: 'POST', body: values });
      setStatus('success');
      setValues(EMPTY);
    } catch (error) {
      setStatus('error');
      setServerError(error.message || 'ارسال پیام ناموفق بود. دوباره تلاش کنید.');
      if (error.data?.errors) setErrors(error.data.errors);
    }
  };

  if (status === 'success') {
    return (
      <div className="contact-success" role="status">
        <span className="contact-success__icon">
          <Icon name="check" size={28} />
        </span>
        <h3>پیام شما ثبت شد</h3>
        <p>کارشناسان پاسازو در اولین فرصت کاری با شما تماس می‌گیرند.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>
          ارسال پیام جدید
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="contact-form__row">
        <div className="field">
          <label htmlFor="cf-name">
            نام و نام خانوادگی <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="مثلاً علی رضایی"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
            required
          />
          {errors.name ? (
            <span className="field__error" id="cf-name-error">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="cf-phone">
            شماره تماس <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'cf-phone-error' : undefined}
            required
          />
          {errors.phone ? (
            <span className="field__error" id="cf-phone-error">
              {errors.phone}
            </span>
          ) : null}
        </div>
      </div>

      <div className="contact-form__row">
        <div className="field">
          <label htmlFor="cf-email">ایمیل</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            dir="ltr"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
          />
          {errors.email ? (
            <span className="field__error" id="cf-email-error">
              {errors.email}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="cf-subject">موضوع</label>
          <select id="cf-subject" name="subject" value={values.subject} onChange={update('subject')}>
            <option value="">انتخاب کنید</option>
            <option value="مدیریت پاساژ">مدیریت پاساژ</option>
            <option value="مشاوره کسب‌وکار">مشاوره کسب‌وکار</option>
            <option value="تور مجازی ۳۶۰ درجه">تور مجازی ۳۶۰ درجه</option>
            <option value="فروش و بازاریابی">فروش و بازاریابی</option>
            <option value="سایر">سایر</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-message">
          متن پیام <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          placeholder="درباره پاساژ یا کسب‌وکار خود برای ما بنویسید…"
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
          required
        />
        {errors.message ? (
          <span className="field__error" id="cf-message-error">
            {errors.message}
          </span>
        ) : null}
      </div>

      <div className="field field--hp" aria-hidden="true">
        <label htmlFor="cf-company">شرکت</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={update('company')} />
      </div>

      {status === 'error' ? (
        <p className="contact-form__error" role="alert">
          {serverError}
        </p>
      ) : null}

      <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
        {status === 'sending' ? 'در حال ارسال…' : 'ارسال پیام'}
        <Icon name="send" size={18} />
      </button>
    </form>
  );
}
