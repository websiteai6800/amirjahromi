import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <button type="button" className="modal__close" onClick={onClose} aria-label="بستن" ref={closeRef}>
          <Icon name="close" size={22} />
        </button>

        <div className="modal__media">
          <img src={project.image} alt={project.title} />
          <span className="modal__badge">{project.kpiValue}</span>
        </div>

        <div className="modal__body">
          <div className="modal__head">
            <h2 id="project-modal-title">{project.title}</h2>
            <span className="modal__meta">
              <Icon name="pin" size={16} />
              {project.city} · {project.year}
            </span>
          </div>

          <p className="modal__desc">{project.description}</p>

          <div className="modal__stats">
            {project.stats.map((stat) => (
              <div key={stat.label} className="modal__stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <ul className="modal__features">
            {project.features.map((feature) => (
              <li key={feature}>
                <Icon name="check" size={16} />
                {feature}
              </li>
            ))}
          </ul>

          <div className="modal__actions">
            <Link to="/contact" className="btn btn--primary" onClick={onClose}>
              درخواست مشاوره برای پروژه مشابه
              <Icon name="arrowLeft" size={18} />
            </Link>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
