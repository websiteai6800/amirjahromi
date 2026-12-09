import Reveal from './Reveal.jsx';

export default function SectionHeading({ kicker, title, description, id, align = 'center' }) {
  return (
    <Reveal className={`section-head section-head--${align}`}>
      {kicker ? <span className="section-head__kicker">{kicker}</span> : null}
      <h2 className="section-head__title" id={id}>
        {title}
      </h2>
      {description ? <p className="section-head__desc">{description}</p> : null}
    </Reveal>
  );
}
