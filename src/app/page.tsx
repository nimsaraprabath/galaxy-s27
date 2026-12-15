import Link from 'next/link';
import { Action, Art, Icon } from '../components/ui';
import { ModelCards } from '../components/pages';
import { VisionSpotlight } from '../components/vision';
import { models } from '../catalog';

const highlights = [
  ['camera','200 MP','Ultra main camera'],['sparkle','Galaxy AI','Context-aware tools'],['phone','One UI 9.6','Interactive software concept'],['chip','Galaxy X1 Pro','Ultra performance platform'],
] as const;

const edge = models[2];

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-image"><source media="(max-width: 700px)" srcSet="/assets/hero-ultra-mobile-v2.webp"/><img src="/assets/hero-ultra-v2.webp" alt="Two Galaxy S27 Ultra concept phones with violet titanium and a luminous purple display" fetchPriority="high" width="1536" height="1024"/></picture>
      <div className="hero-scrim"/>
      <div className="shell hero-content">
        <p className="hero-kicker"><Icon name="sparkle" size={16}/> INDEPENDENT LAUNCH CONCEPT</p>
        <h1 id="hero-title">Galaxy S27<br/><span>Series</span></h1>
        <p className="hero-lede">A new orbit for Galaxy. Meet the next-generation flagship concept, powered by Galaxy AI and One UI 9.6.</p>
        <div className="action-row"><Action to="series" primary>Explore the series</Action><Action to="launch"><Icon name="play" size={16}/> Launch experience</Action></div>
      </div>
      <div className="shell hero-caption"><span>TITANIUM VIOLET</span><span aria-hidden="true"/> GALAXY S27 ULTRA</div>
    </section>
    <section className="metrics" aria-label="Series highlights"><div className="shell metrics-grid">{highlights.map(([icon,value,label]) => <div className="metric" key={value}><Icon name={icon} size={24}/><div><strong>{value}</strong><small>{label}</small></div></div>)}</div></section>
    <VisionSpotlight/>
    <section className="shell home-section" aria-labelledby="lineup-title"><div className="section-heading motion-reveal"><div><p className="eyebrow">THE LINEUP</p><h2 id="lineup-title">Find your Galaxy.</h2></div><Action to="compare">Compare models</Action></div><ModelCards/></section>
    <section className="shell home-section" aria-labelledby="edge-title">
      <div className="edge-spotlight motion-reveal">
        <div className="edge-spotlight-copy">
          <p className="eyebrow">NEW MODEL CONCEPT · DUSK BLUE</p>
          <h2 id="edge-title">{edge.name}</h2>
          <p>The thinnest phone in the concept lineup pairs a full-size display with a 200 MP main camera.</p>
          <dl className="edge-spotlight-specs">
            <div><dt>Thickness</dt><dd>{edge.depth}</dd></div>
            <div><dt>Weight</dt><dd>{edge.weight}</dd></div>
            <div><dt>Display</dt><dd>{edge.display}</dd></div>
          </dl>
          <div className="action-row">
            <Action to={edge.slug} primary>Explore Galaxy S27 Edge</Action>
            <Action to={`/studio/?model=${edge.slug}`}>Choose a finish</Action>
          </div>
        </div>
        <Art name={edge.slug} alt="Galaxy S27 Edge concept in Dusk Blue"/>
      </div>
    </section>
    <section className="shell home-section feature-section" aria-labelledby="experience-title"><div className="section-heading motion-reveal"><div><p className="eyebrow">THE GALAXY EXPERIENCE</p><h2 id="experience-title">Inside the S27.</h2></div></div><div className="feature-grid">
      <Link className="feature-card" href="/camera/"><Art name="camera" alt="Violet titanium camera rings in close detail"/><div><span>CAMERA</span><h3>Follow the light.</h3></div></Link>
      <Link className="feature-card" href="/galaxy-ai/"><Art name="ai" alt="Luminous violet glass ribbons"/><div><span>GALAXY AI</span><h3>Help, right when you need it.</h3></div></Link>
      <Link className="feature-card one-ui-feature" href="/one-ui/"><Art name="hero-ultra-mobile-v2" alt="Galaxy concept phone with its display lit"/><div><span>ONE UI 9.6</span><h3>A calmer Galaxy.</h3></div></Link>
    </div></section>
    <section className="shell home-section"><div className="studio-banner"><div><p className="eyebrow">DESIGN STUDIO</p><h2>Make it yours.</h2><p>Choose a model, finish and storage for your concept Galaxy.</p></div><Action to="studio" primary>Open Design Studio</Action></div></section>
  </>;
}
