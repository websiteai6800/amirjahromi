import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';

const NAV = [
  { to: '/', label: 'صفحه اصلی' },
  { to: '/about', label: 'درباره ما' },
  { to: '/services', label: 'خدمات ما' },
  { to: '/portfolio', label: 'نمونه‌کارها' },
  { to: '/contact', label: 'تماس با ما' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="header__inner">
        <Link to="/" className="header__brand" aria-label="پاسازو، صفحه اصلی">
          <Logo />
        </Link>

        <nav className="header__nav" aria-label="منوی اصلی">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `header__link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <Link to="/contact" className="btn btn--primary header__cta">
            با ما در ارتباط باشید
            <Icon name="arrowLeft" size={18} />
          </Link>
          <button
            type="button"
            className="header__burger"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'بستن منو' : 'باز کردن منو'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="mobile-nav" id="mobile-nav">
          <nav aria-label="منوی موبایل">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `mobile-nav__link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
                <Icon name="chevronLeft" size={18} />
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className="btn btn--primary mobile-nav__cta">
            با ما در ارتباط باشید
            <Icon name="arrowLeft" size={18} />
          </Link>
        </div>
      ) : null}
    </header>
  );
}
