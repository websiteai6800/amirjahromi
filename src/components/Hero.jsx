import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function Hero({ hero }) {
  const slides = hero.slides || [];
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);

  const goTo = useCallback(
    (next) => {
      if (!count) return;
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (paused || count < 2) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % count), 7000);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') goTo(index + 1);
    if (event.key === 'ArrowRight') goTo(index - 1);
  };

  const onTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 45) goTo(index + (delta < 0 ? 1 : -1));
    touchStart.current = null;
  };

  return (
    <section className="hero" aria-label="معرفی پاسازو">
      <div className="container">
        <div
          className="hero__panel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <span className="hero__glow hero__glow--a" aria-hidden="true" />
          <span className="hero__glow hero__glow--b" aria-hidden="true" />
          <span className="hero__ring" aria-hidden="true" />

          <div className="hero__copy">
            <span className="hero__kicker">
              <Icon name="sparkle" size={16} />
              {hero.kicker}
            </span>
            <h1 className="hero__title">{hero.title}</h1>
            <p className="hero__subtitle">{hero.subtitle}</p>
            <p className="hero__desc">{hero.description}</p>
            <div className="hero__actions">
              <Link to={hero.ctaHref || '/about'} className="btn btn--primary btn--lg">
                {hero.ctaLabel}
                <Icon name="arrowLeft" size={18} />
              </Link>
            </div>
          </div>

          <div className="hero__media">
            {slides.map((slide, slideIndex) => (
              <div
                key={slide.image}
                className={`hero__slide${slideIndex === index ? ' is-active' : ''}`}
                aria-hidden={slideIndex === index ? undefined : 'true'}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading={slideIndex === 0 ? 'eager' : 'lazy'}
                  fetchPriority={slideIndex === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              </div>
            ))}
            <span className="hero__media-fade" aria-hidden="true" />
          </div>

          {count > 1 ? (
            <>
              <button
                type="button"
                className="hero__nav hero__nav--prev"
                onClick={() => goTo(index - 1)}
                aria-label="اسلاید قبلی"
              >
                <Icon name="chevronLeft" size={22} />
              </button>
              <button
                type="button"
                className="hero__nav hero__nav--next"
                onClick={() => goTo(index + 1)}
                aria-label="اسلاید بعدی"
              >
                <Icon name="chevronRight" size={22} />
              </button>
              <div className="hero__dots" role="tablist" aria-label="اسلایدهای هدر">
                {slides.map((slide, slideIndex) => (
                  <button
                    key={slide.image}
                    type="button"
                    role="tab"
                    aria-selected={slideIndex === index}
                    aria-label={`اسلاید ${slideIndex + 1}`}
                    className={`hero__dot${slideIndex === index ? ' is-active' : ''}`}
                    onClick={() => goTo(slideIndex)}
                  />
                ))}
              </div>
              <p className="sr-only" aria-live="polite">
                اسلاید {index + 1} از {count}
              </p>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
