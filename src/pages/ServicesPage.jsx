import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { useSite } from '../lib/site.jsx';
import { usePageMeta } from '../lib/usePageMeta.js';

const PROCESS = [
  { step: '۰۱', title: 'شناخت و تحلیل', text: 'بازدید میدانی، بررسی داده‌های فروش و ترافیک و گفت‌وگو با کسب‌وکارهای مستقر.' },
  { step: '۰۲', title: 'طراحی راهکار', text: 'تدوین برنامه مدیریتی، بازاریابی و چیدمان متناسب با موقعیت و اهداف پاساژ.' },
  { step: '۰۳', title: 'اجرا و استقرار', text: 'پیاده‌سازی سامانه‌ها، کمپین‌ها و ساختار مدیریتی با همراهی تیم پاسازو.' },
  { step: '۰۴', title: 'پایش و بهبود', text: 'گزارش‌های دوره‌ای، تحلیل نتایج و بهینه‌سازی مستمر برای رشد پایدار.' },
];

export default function ServicesPage() {
  const { content } = useSite();
  usePageMeta('خدمات ما', 'مدیریت کسب‌وکار، CRM پاساژ، تور مجازی ۳۶۰ درجه و بازاریابی حرفه‌ای؛ خدمات تخصصی پاسازو.');

  return (
    <>
      <PageHero
        kicker="خدمات ما"
        title="راهکارهای کامل برای پاساژ شما"
        description="از مشاوره تخصصی تا مدیریت کامل بهره‌برداری؛ هر خدمت پاسازو برای یک هدف مشخص طراحی شده است: رشد پایدار مجموعه شما."
      />

      <section className="service-list">
        <div className="container">
          {content.services.map((service, index) => (
            <Reveal key={service.id} className="service-detail" id={service.id}>
              <div className="service-detail__side">
                <span className="service-detail__index">{`۰${index + 1}`.slice(-2)}</span>
                <span className="service-detail__icon">
                  <Icon name={service.icon} size={32} />
                </span>
              </div>
              <div className="service-detail__body">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                {service.features?.length ? (
                  <ul className="service-detail__features">
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <Icon name="check" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="service-detail__action">
                <Link to="/contact" className="btn btn--ghost">
                  درخواست مشاوره
                  <Icon name="arrowLeft" size={18} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="process">
        <div className="container">
          <div className="process__head">
            <h2>مسیر همکاری با پاسازو</h2>
            <p>چهار گام روشن از اولین جلسه تا رشد پایدار مجموعه.</p>
          </div>
          <div className="process__grid">
            {PROCESS.map((item, index) => (
              <Reveal key={item.step} delay={index * 80} className="process__item">
                <span className="process__step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand why={content.why} cta={content.cta} />
    </>
  );
}
