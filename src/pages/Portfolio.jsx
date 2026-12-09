import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { useSite } from '../lib/site.jsx';
import { usePageMeta } from '../lib/usePageMeta.js';

export default function Portfolio() {
  const { content } = useSite();
  const [modalProject, setModalProject] = useState(null);
  usePageMeta('نمونه‌کارها', 'پروژه‌های موفق پاسازو در مدیریت، بازاریابی و توسعه پاساژها و مراکز تجاری.');

  return (
    <>
      <PageHero
        kicker="نمونه‌کارها"
        title="پروژه‌های موفق ما"
        description="نتیجه کار ما را نه در کلمات، بلکه در نرخ اشغال، رشد درآمد و رضایت کسب‌وکارها ببینید."
      />

      <section className="portfolio">
        <div className="container">
          <div className="portfolio__grid">
            {content.projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 80} className="work-card">
                <button
                  type="button"
                  className="work-card__btn"
                  onClick={() => setModalProject(project)}
                  aria-label={`مشاهده جزئیات ${project.title}`}
                >
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                  <span className="work-card__shade" aria-hidden="true" />
                  <span className="work-card__kpi">{project.kpiValue}</span>
                  <span className="work-card__info">
                    <strong>{project.title}</strong>
                    <small>
                      <Icon name="pin" size={14} />
                      {project.city} · {project.year}
                    </small>
                  </span>
                  <span className="work-card__arrow" aria-hidden="true">
                    <Icon name="arrowUpLeft" size={20} />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {modalProject ? <ProjectModal project={modalProject} onClose={() => setModalProject(null)} /> : null}
      <ClosingBand why={content.why} cta={content.cta} />
    </>
  );
}
