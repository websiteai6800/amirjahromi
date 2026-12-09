import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Managers({ managers }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({
      start: Math.abs(el.scrollLeft) < 4,
      end: Math.abs(el.scrollLeft) >= max - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    const el = trackRef.current;
    if (!el) return undefined;
    el.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [updateEdges]);

  const scroll = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.manager-card');
    const amount = card ? card.getBoundingClientRect().width + 22 : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  return (
    <section className="managers" id="managers">
      <div className="container">
        <div className="managers__head">
          <SectionHeading kicker="تیم رهبری پاسازو" title="مدیران موفق ما" align="start" />
          <div className="managers__controls">
            <button type="button" onClick={() => scroll(1)} aria-label="مدیران قبلی" disabled={edges.start}>
              <Icon name="chevronLeft" size={20} />
            </button>
            <button type="button" onClick={() => scroll(-1)} aria-label="مدیران بعدی" disabled={edges.end}>
              <Icon name="chevronRight" size={20} />
            </button>
          </div>
        </div>

        <div className="managers__track" ref={trackRef}>
          {managers.map((manager, index) => (
            <Reveal key={manager.id} delay={index * 70} className="manager-card">
              <div className="manager-card__photo">
                <img src={manager.photo} alt={`${manager.name}، ${manager.role} ${manager.mall}`} loading="lazy" />
              </div>
              <h3>{manager.name}</h3>
              <p className="manager-card__role">{manager.role}</p>
              <p className="manager-card__mall">{manager.mall}</p>
              <p className="manager-card__city">
                <Icon name="pin" size={15} />
                {manager.city}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
