import { useId } from 'react';

export default function Logo({ variant = 'dark', showTagline = true, className = '' }) {
  const id = useId();
  return (
    <span className={`logo logo--${variant} ${className}`}>
      <svg className="logo__mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#4B00A8" />
            <stop offset="1" stopColor="#9B4DFF" />
          </linearGradient>
        </defs>
        <rect x="6" y="24" width="7" height="13" rx="2.6" fill={`url(#${id})`} />
        <rect x="17.5" y="16" width="7" height="21" rx="2.6" fill={`url(#${id})`} />
        <rect x="29" y="7" width="7" height="30" rx="2.6" fill={`url(#${id})`} />
        <path d="M6 18.5 15.5 11l6 4.5L38 4" fill="none" stroke="#B77BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      </svg>
      <span className="logo__text">
        <strong>پاسازو</strong>
        {showTagline ? <small>راهکاری نوین برای مدیریت پاساژها</small> : null}
      </span>
    </span>
  );
}
