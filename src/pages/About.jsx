import PageHero from '../components/PageHero.jsx';
import Managers from '../components/Managers.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { useSite } from '../lib/site.jsx';
import { usePageMeta } from '../lib/usePageMeta.js';

const VALUES = [
  { icon: 'shield', title: 'تعهد حرفه‌ای', text: 'هر قرارداد با شفافیت کامل، گزارش‌دهی منظم و مسئولیت‌پذیری اجرا می‌شود.' },
  { icon: 'chart', title: 'تصمیم بر پایه داده', text: 'تحلیل ترافیک، فروش و رفتار مشتری، مبنای برنامه‌ریزی ما برای هر پاساژ است.' },
  { icon: 'sparkle', title: 'راهکارهای نوین', text: 'از تور مجازی ۳۶۰ درجه تا سامانه CRM اختصاصی؛ ابزارهای امروز برای بازار فردا.' },
  { icon: 'users', title: 'همراهی دائمی', text: 'پس از تحویل پروژه هم در کنار شما می‌مانیم و مسیر رشد را پیوسته پایش می‌کنیم.' },
];

const STATS = [
  { value: '۱۲+', label: 'سال تجربه در مدیریت مراکز تجاری' },
  { value: '۲۴', label: 'پاساژ و مجتمع تحت مدیریت' },
  { value: '۹۸٪', label: 'رضایت مدیران و شرکای تجاری' },
];

export default function About() {
  const { content } = useSite();
  usePageMeta('درباره ما', 'داستان پاسازو، تیم متخصص و رویکرد داده‌محور ما در مدیریت، مشاوره و توسعه مراکز تجاری.');

  return (
    <>
      <PageHero
        kicker="درباره ما"
        title="پاسازو؛ شریک رشد مراکز تجاری"
        description="ما باور داریم هر پاساژ می‌تواند به یک مقصد تجاری زنده و سودآور تبدیل شود؛ به شرطی که با دانش، داده و تجربه مدیریت شود."
      />

      <section className="about">
        <div className="container about__grid">
          <Reveal className="about__media">
            <img src="/images/hero-1.jpg" alt="آتریوم یک مرکز خرید مدرن" loading="lazy" decoding="async" />
            <span className="about__badge">
              <Icon name="star" size={18} />
              از ۱۳۹۲ تا امروز
            </span>
          </Reveal>

          <Reveal className="about__body" delay={120}>
            <h2>از مشاوره تا بهره‌برداری، در کنار شما</h2>
            <p>
              پاسازو کار خود را با مشاوره به مدیران پاساژهای محلی آغاز کرد و امروز به مجموعه‌ای تخصصی در مدیریت،
              بازاریابی و توسعه مراکز تجاری تبدیل شده است. تیم ما ترکیبی از متخصصان مدیریت، بازاریابی، معماری و
              فناوری است که در کنار هم یک تجربه خرید بهتر و یک کسب‌وکار پایدارتر می‌سازند.
            </p>
            <p>
              رویکرد ما ساده است: ابتدا وضعیت مجموعه را دقیق می‌سنجیم، سپس با برنامه‌ای شفاف و قابل اندازه‌گیری
              اقدام می‌کنیم و نتیجه را به‌صورت مستمر گزارش می‌دهیم. این چرخه، همان چیزی است که ما آن را
              «مدیریت هوشمند پاساژ» می‌نامیم.
            </p>
            <ul className="about__stats">
              {STATS.map((stat) => (
                <li key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="values">
        <div className="container">
          <div className="values__head">
            <h2>ارزش‌هایی که ما را متفاوت می‌کند</h2>
            <p>اصولی که در هر پروژه، از یک مشاوره کوتاه تا مدیریت کامل، به آن پایبندیم.</p>
          </div>
          <div className="values__grid">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 80} className="value-card">
                <span className="value-card__icon">
                  <Icon name={value.icon} size={26} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Managers managers={content.managers} />
      <ClosingBand why={content.why} cta={content.cta} />
    </>
  );
}
