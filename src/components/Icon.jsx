const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const ICONS = {
  building: (
    <>
      <path d="M3 21h18" />
      <path d="M5.5 21V6.8L12 3.2l6.5 3.6V21" />
      <path d="M9.2 9.2h1.6M13.2 9.2h1.6M9.2 13h1.6M13.2 13h1.6M10 21v-3.6h4V21" />
    </>
  ),
  crm: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
      <path d="M16.2 5.6a3 3 0 0 1 0 5.5" />
      <path d="M17.6 14.6a6 6 0 0 1 3.6 5.4" />
    </>
  ),
  panorama: (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" />
      <path d="M6.5 6.9c1.5.9 3.4 1.4 5.5 1.4s4-.5 5.5-1.4" />
    </>
  ),
  sales: (
    <>
      <rect x="2.6" y="7" width="18.8" height="13" rx="2.6" />
      <path d="M8.6 7V5.6A2.6 2.6 0 0 1 11.2 3h1.6a2.6 2.6 0 0 1 2.6 2.6V7" />
      <path d="M2.6 12.4h18.8" />
      <path d="M10 12.4v2.4h4v-2.4" />
    </>
  ),
  check: <path d="m4.6 12.6 4.8 4.8L19.6 6.6" />,
  chevronLeft: <path d="m15 5-7 7 7 7" />,
  chevronRight: <path d="m9 5 7 7-7 7" />,
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="m11.5 18-6-6 6-6" />
    </>
  ),
  arrowUpLeft: (
    <>
      <path d="M17 17 7 7" />
      <path d="M7 15V7h8" />
    </>
  ),
  play: <path d="M8.5 5.4v13.2L19 12z" fill="currentColor" stroke="none" />,
  phone: (
    <path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L7.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  ),
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 6.5 9 6.2 9-6.2" />
    </>
  ),
  pin: (
    <>
      <path d="M20.5 10.4c0 6.4-8.5 11.6-8.5 11.6S3.5 16.8 3.5 10.4a8.5 8.5 0 0 1 17 0z" />
      <circle cx="12" cy="10.2" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.4 1.9" />
    </>
  ),
  instagram: (
    <>
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  telegram: (
    <>
      <path d="M21.6 3.4 2.9 10.5c-.7.3-.7 1.2 0 1.5l4.5 1.6 1.7 5.3c.2.6.9.8 1.3.3l2.5-2.5 4.4 3.2c.5.4 1.2.1 1.4-.5l3.6-15c.2-.8-.5-1.4-1.3-1.1z" />
      <path d="m7.4 13.6 10.3-6.5-7.9 7.6" />
    </>
  ),
  linkedin: (
    <>
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="4.2" />
      <path d="M7.6 10.4v6.2" />
      <circle cx="7.6" cy="7.6" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.4 16.6v-6.2M11.4 13.2a2.6 2.6 0 0 1 5.2 0v3.4" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M21 11.6A8.6 8.6 0 0 1 8.2 19l-4.7 1.4 1.4-4.6A8.6 8.6 0 1 1 21 11.6z" />
      <path d="M9.2 8.6c-.3.6-.2 1.7.7 2.8.9 1.1 2 1.7 2.7 1.8.5.1 1-.2 1.2-.6l.2-.6-1.6-.8-.7.6a4 4 0 0 1-1.6-1.6l.6-.7-.8-1.6-.7.1z" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  sparkle: (
    <>
      <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9z" />
    </>
  ),
  quote: (
    <>
      <path d="M9.5 6.5c-3 1.4-4.8 3.9-4.8 7.2 0 2.3 1.3 3.8 3.2 3.8 1.8 0 3-1.2 3-2.9 0-1.6-1.1-2.7-2.6-2.7-.3 0-.6 0-.8.1.3-1.4 1.3-2.6 2.8-3.4z" />
      <path d="M19 6.5c-3 1.4-4.8 3.9-4.8 7.2 0 2.3 1.3 3.8 3.2 3.8 1.8 0 3-1.2 3-2.9 0-1.6-1.1-2.7-2.6-2.7-.3 0-.6 0-.8.1.3-1.4 1.3-2.6 2.8-3.4z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 5.7v5.6c0 4.3 2.9 7.7 7 9.7 4.1-2 7-5.4 7-9.7V5.7z" />
      <path d="m9 11.7 2.2 2.2 4-4.3" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <path d="M8 16.5V12M12.5 16.5V7.5M17 16.5v-6" />
    </>
  ),
  star: <path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z" />,
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="m20 4-9 9" />
      <path d="M19 14v4.5A1.5 1.5 0 0 1 17.5 20h-12A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5H10" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.4" />
      <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" />
    </>
  ),
  logout: (
    <>
      <path d="M14 20H6.5A1.5 1.5 0 0 1 5 18.5v-13A1.5 1.5 0 0 1 6.5 4H14" />
      <path d="M17 8l4 4-4 4M9.5 12H21" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9.5 7V4.8h5V7" />
      <path d="M6.5 7l.8 12.2A1.5 1.5 0 0 0 8.8 20.6h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  send: (
    <>
      <path d="M21.5 3 2.8 10.1c-.7.3-.7 1.2 0 1.5l4.5 1.6 1.7 5.3c.2.6.9.8 1.3.3l2.5-2.5 4.4 3.2c.5.4 1.2.1 1.4-.5l3.6-15c.2-.8-.5-1.4-1.3-1.1z" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.6" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m4 17 4.5-4.2 3.3 3 3-2.6L20 17" />
    </>
  ),
  edit: (
    <>
      <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17z" />
      <path d="m14 6 4 4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
      <path d="M16.2 5.6a3 3 0 0 1 0 5.5" />
      <path d="M17.6 14.6a6 6 0 0 1 3.6 5.4" />
    </>
  ),
  inbox: (
    <>
      <path d="M3.5 12.5 6 4.8A2 2 0 0 1 7.9 3.4h8.2A2 2 0 0 1 18 4.8l2.5 7.7" />
      <path d="M3.5 12.5h4l1.3 2.4h6.4l1.3-2.4h4v5.1a2.4 2.4 0 0 1-2.4 2.4H5.9a2.4 2.4 0 0 1-2.4-2.4z" />
    </>
  ),
  text: (
    <>
      <path d="M4 6h16M4 11h10M4 16h13" />
    </>
  ),
};

export default function Icon({ name, size = 22, className = '', title }) {
  const glyph = ICONS[name];
  if (!glyph) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      focusable="false"
      {...stroke}
    >
      {title ? <title>{title}</title> : null}
      {glyph}
    </svg>
  );
}
