import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { useSite } from '../lib/site.jsx';

const QUICK_LINKS = [
  { to: '/', label: 'صفحه اصلی' },
  { to: '/about', label: 'درباره ما' },
  { to: '/services', label: 'خدمات ما' },
  { to: '/portfolio', label: 'نمونه‌کارها' },
];

export default function Footer() {
  const { content } = useSite();
  const { brand, contact, social, copyright } = content.settings;

  return (
    <footer className="footer">
      <svg className="footer__wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 H1440 V34 C1200,80 960,6 720,38 C480,70 240,16 0,48 Z" fill="#F4EAFF" />
      </svg>

      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo variant="light" />
          <p className="footer__about">{brand.intro}</p>
          <p className="footer__slogan">پاسازو | انتخاب هوشمند مدیریت موفق</p>
        </div>

        <div className="footer__col">
          <h3>دسترسی سریع</h3>
          <ul className="footer__links">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>
                  <Icon name="chevronLeft" size={14} />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3>تماس با ما</h3>
          <ul className="footer__contact">
            <li>
              <Icon name="phone" size={18} />
              <a href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`} dir="ltr">
                {contact.phone}
              </a>
            </li>
            <li>
              <Icon name="pin" size={18} />
              <span>{contact.address}</span>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${contact.email}`} dir="ltr">
                {contact.email}
              </a>
            </li>
            <li>
              <Icon name="clock" size={18} />
              <span>{contact.hours}</span>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>ما را دنبال کنید</h3>
          <p className="footer__follow">پاسازو را در شبکه‌های اجتماعی دنبال کنید و از تازه‌ترین پروژه‌ها باخبر شوید.</p>
          <div className="footer__social">
            {social.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={item.label}
                title={item.label}
              >
                <Icon name={item.name} size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>{copyright}</p>
          <p className="footer__credit">© ۱۴۰۵ پاسازو — تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
}
