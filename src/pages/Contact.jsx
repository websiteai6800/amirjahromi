import PageHero from '../components/PageHero.jsx';
import ContactForm from '../components/ContactForm.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { useSite } from '../lib/site.jsx';
import { usePageMeta } from '../lib/usePageMeta.js';

export default function Contact() {
  const { content } = useSite();
  const { contact, social } = content.settings;
  usePageMeta('تماس با ما', 'برای مشاوره مدیریت پاساژ، بازاریابی و توسعه مراکز تجاری با تیم پاسازو در تماس باشید.');

  return (
    <>
      <PageHero
        kicker="تماس با ما"
        title="گفت‌وگو را آغاز کنیم"
        description="برای مشاوره تخصصی، مدیریت پاساژ یا هر پرسشی درباره خدمات پاسازو، فرم زیر را تکمیل کنید یا مستقیم با ما تماس بگیرید."
      />

      <section className="contact">
        <div className="container contact__grid">
          <Reveal className="contact__form-card">
            <h2>فرم درخواست مشاوره</h2>
            <p className="contact__form-intro">اطلاعات شما محفوظ می‌ماند و فقط برای پاسخ‌گویی استفاده می‌شود.</p>
            <ContactForm />
          </Reveal>

          <Reveal className="contact__aside" delay={120}>
            <div className="contact__info-card">
              <h2>اطلاعات تماس</h2>
              <ul>
                <li>
                  <span className="contact__info-icon">
                    <Icon name="phone" size={20} />
                  </span>
                  <div>
                    <small>تلفن</small>
                    <a href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`} dir="ltr">
                      {contact.phone}
                    </a>
                  </div>
                </li>
                <li>
                  <span className="contact__info-icon">
                    <Icon name="mail" size={20} />
                  </span>
                  <div>
                    <small>ایمیل</small>
                    <a href={`mailto:${contact.email}`} dir="ltr">
                      {contact.email}
                    </a>
                  </div>
                </li>
                <li>
                  <span className="contact__info-icon">
                    <Icon name="pin" size={20} />
                  </span>
                  <div>
                    <small>نشانی</small>
                    <p>{contact.address}</p>
                  </div>
                </li>
                <li>
                  <span className="contact__info-icon">
                    <Icon name="clock" size={20} />
                  </span>
                  <div>
                    <small>ساعات پاسخ‌گویی</small>
                    <p>{contact.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="contact__social-card">
              <h3>ما را دنبال کنید</h3>
              <div className="contact__social">
                {social.map((item) => (
                  <a key={item.name} href={item.url} target="_blank" rel="noreferrer noopener" aria-label={item.label}>
                    <Icon name={item.name} size={20} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
