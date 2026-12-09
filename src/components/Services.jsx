import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Services({ services }) {
  return (
    <section className="services" id="services">
      <svg className="services__wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 H1440 V40 C1180,88 940,4 720,34 C500,64 250,10 0,52 Z" fill="#FBF8FF" />
      </svg>

      <div className="container">
        <SectionHeading kicker="کارهایی که انجام می‌دهیم" title="خدمات ما" />

        <div className="services__grid">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 90} className="services__item">
              <Link to={`/services#${service.id}`} className="service-card">
                <span className="service-card__icon">
                  <Icon name={service.icon} size={30} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-card__more">
                  جزئیات خدمت
                  <Icon name="arrowLeft" size={16} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
