import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';

export default function ClosingBand({ why, cta }) {
  return (
    <section className="closing">
      <span className="closing__glow" aria-hidden="true" />
      <div className="closing__inner">
        <Reveal className="closing__why">
          <span className="closing__kicker">تجربه‌ای متفاوت از مدیریت</span>
          <h2>{why.title}</h2>
          <p className="closing__desc">{why.description}</p>
          <ul className="closing__list">
            {why.items.map((item) => (
              <li key={item}>
                <span className="closing__check">
                  <Icon name="check" size={15} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="closing__media" delay={120}>
          <img src={why.image} alt="نمای داخلی یک مرکز خرید مدرن" loading="lazy" decoding="async" />
          <span className="closing__media-badge">
            <Icon name="shield" size={18} />
            همراهی تا موفقیت
          </span>
        </Reveal>

        <Reveal className="closing__cta" delay={200}>
          <span className="closing__cta-glow" aria-hidden="true" />
          <span className="closing__cta-mark" aria-hidden="true">
            <svg viewBox="0 0 44 44" focusable="false">
              <rect x="6" y="24" width="7" height="13" rx="2.6" fill="currentColor" opacity="0.5" />
              <rect x="17.5" y="16" width="7" height="21" rx="2.6" fill="currentColor" opacity="0.7" />
              <rect x="29" y="7" width="7" height="30" rx="2.6" fill="currentColor" />
            </svg>
          </span>
          <h2>{cta.title}</h2>
          <p>{cta.text}</p>
          <Link to={cta.buttonHref || '/contact'} className="btn btn--white">
            {cta.buttonLabel}
            <Icon name="arrowLeft" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
