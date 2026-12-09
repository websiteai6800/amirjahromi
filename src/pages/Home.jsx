import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import Projects from '../components/Projects.jsx';
import Managers from '../components/Managers.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import { useSite } from '../lib/site.jsx';
import { usePageMeta } from '../lib/usePageMeta.js';

export default function Home() {
  const { content } = useSite();
  usePageMeta(null, content.settings.brand.intro);

  return (
    <>
      <Hero hero={content.hero} />
      <Services services={content.services} />
      <Projects projects={content.projects} />
      <Managers managers={content.managers} />
      <ClosingBand why={content.why} cta={content.cta} />
    </>
  );
}
