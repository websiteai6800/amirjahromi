import Reveal from './Reveal.jsx';

export default function PageHero({ kicker, title, description, children }) {
  return (
    <section className="page-hero">
      <div className="page-hero__glow page-hero__glow--a" aria-hidden="true" />
      <div className="page-hero__glow page-hero__glow--b" aria-hidden="true" />
      <div className="container page-hero__inner">
        <Reveal>
          {kicker ? <span className="page-hero__kicker">{kicker}</span> : null}
          <h1 className="page-hero__title">{title}</h1>
          {description ? <p className="page-hero__desc">{description}</p> : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
