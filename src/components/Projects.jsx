import { useState } from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import ProjectModal from './ProjectModal.jsx';

export default function Projects({ projects }) {
  const [active, setActive] = useState(0);
  const [modalProject, setModalProject] = useState(null);
  const project = projects[active] || projects[0];

  const step = (direction) => {
    setActive((value) => (value + direction + projects.length) % projects.length);
  };

  if (!project) return null;

  return (
    <section className="projects" id="projects">
      <div className="container">
        <SectionHeading kicker="نمونه‌ای از همکاری‌های ما" title="پروژه‌های موفق ما" />

        <Reveal className="projects__stage">
          <button type="button" className="projects__nav projects__nav--prev" onClick={() => step(-1)} aria-label="پروژه قبلی">
            <Icon name="chevronLeft" size={22} />
          </button>
          <button type="button" className="projects__nav projects__nav--next" onClick={() => step(1)} aria-label="پروژه بعدی">
            <Icon name="chevronRight" size={22} />
          </button>

          <div className="projects__panel">
            <div className="projects__media" key={project.id}>
              <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
              <button
                type="button"
                className="projects__play"
                onClick={() => setModalProject(project)}
                aria-label={`مشاهده ویدئو و جزئیات ${project.title}`}
              >
                <Icon name="play" size={22} />
              </button>
              <div className="projects__overlay">
                <span className="projects__kpi">{project.kpiLabel}</span>
                <h3>{project.kpiValue}</h3>
                <p>{project.description}</p>
                <button type="button" className="btn btn--primary" onClick={() => setModalProject(project)}>
                  مشاهده ویدئو و جزئیات پروژه
                  <Icon name="arrowLeft" size={18} />
                </button>
              </div>
            </div>

            <div className="projects__list" role="tablist" aria-label="فهرست پروژه‌ها">
              {projects.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  className={`project-tab${index === active ? ' is-active' : ''}`}
                  onClick={() => setActive(index)}
                >
                  <span className="project-tab__thumb">
                    <img src={item.image} alt="" loading="lazy" />
                  </span>
                  <span className="project-tab__meta">
                    <strong>{item.title}</strong>
                    <small>
                      {item.city} · {item.year}
                    </small>
                  </span>
                  <Icon name="chevronLeft" size={18} />
                </button>
              ))}
            </div>
          </div>

          <div className="projects__dots">
            {projects.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`projects__dot${index === active ? ' is-active' : ''}`}
                aria-label={`نمایش ${item.title}`}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </Reveal>
      </div>

      {modalProject ? <ProjectModal project={modalProject} onClose={() => setModalProject(null)} /> : null}
    </section>
  );
}
