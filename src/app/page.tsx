import Link from 'next/link';
import { Action, Art, Icon } from '../components/ui';
import { ModelCards } from '../components/pages';
import { VisionSpotlight } from '../components/vision';
import { HeritageSpotlight } from '../components/heritage';
import { UltraDetails } from '../components/ultra-details';

const ultraSpecs = [
  ['200 MP', 'Main camera'],
  ['5×', 'Optical telephoto'],
  ['6.9″', 'QHD+ display'],
  ['S Pen', 'Built-in'],
] as const;

const features = [
  {
    route:'/camera/',
    image:'ultra-optics',
    alt:'Close detail of four optical rings on the Titanium Violet S27 Ultra concept',
    name:'Camera',
    title:'A closer look.',
  },
  {
    route:'/galaxy-ai/',
    image:'ai',
    alt:'Folded glass ribbons illuminated against a dark background',
    name:'Galaxy AI',
    title:'Help when you need it.',
  },
  {
    route:'/one-ui/#simulator',
    image:'ultra-titanium-mobile',
    alt:'Galaxy S27 Ultra concept with a blue-gray display and S Pen',
    name:'One UI Web OS',
    title:'Try the live simulator.',
  },
];

export default function Home() {
  return <>
    <section className="flagship-hero" aria-labelledby="hero-title">
      <div className="shell flagship-layout">
        <div className="flagship-copy">
          <p className="eyebrow">INDEPENDENT FLAGSHIP CONCEPT</p>
          <h1 id="hero-title">Galaxy S27 <span>Ultra</span></h1>
          <p className="flagship-lede">Titanium Violet. A 200 MP camera, built-in S Pen, and the next One UI concept.</p>
          <div className="action-row">
            <Action to="galaxy-s27-ultra" primary>Explore the Ultra</Action>
            <Action to="launch"><Icon name="play" size={16}/> Launch experience</Action>
          </div>
        </div>
        <figure className="flagship-figure">
          <picture>
            <source media="(max-width: 700px)" srcSet="/assets/ultra-titanium-mobile.webp"/>
            <img src="/assets/ultra-titanium.webp" alt="Titanium Violet Galaxy S27 Ultra concept shown front and back with its S Pen on slate"
              width={1536} height={1024} fetchPriority="high"/>
          </picture>
          <figcaption>Titanium Violet</figcaption>
        </figure>
      </div>
    </section>

    <section className="flagship-specs" aria-label="Galaxy S27 Ultra concept highlights">
      <dl className="shell">
        {ultraSpecs.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>

    <HeritageSpotlight/>

    <section className="shell home-section" aria-labelledby="lineup-title">
      <div className="section-heading motion-reveal">
        <h2 id="lineup-title">The Galaxy S27 lineup</h2>
        <div className="action-row"><Action to="find-your-galaxy" primary>Try Galaxy Finder</Action><Action to="compare">Compare models</Action></div>
      </div>
      <ModelCards/>
    </section>

    <section className="shell home-section" aria-labelledby="edge-home-title">
      <div className="edge-editorial motion-reveal">
        <Art name="galaxy-s27-edge" alt="Dusk Blue Galaxy S27 Edge concept"/>
        <div>
          <p className="eyebrow">DESIGNED TO CARRY</p>
          <h2 id="edge-home-title">Galaxy S27 Edge</h2>
          <p>A 5.8 mm profile and a full 6.7-inch display. See how the Edge balances screen size and weight.</p>
          <Action to="galaxy-s27-edge">Explore the Edge</Action>
        </div>
      </div>
    </section>

    <VisionSpotlight/>

    <UltraDetails/>

    <section className="shell home-section" aria-labelledby="experience-title">
      <div className="section-heading motion-reveal"><h2 id="experience-title">Explore what’s inside</h2></div>
      <div className="feature-grid home-features">
        {features.map(feature => <Link className="feature-card" key={feature.route} href={feature.route}>
          <Art name={feature.image} alt={feature.alt}/>
          <div><span>{feature.name}</span><h3>{feature.title}</h3></div>
        </Link>)}
      </div>
    </section>

    <section className="shell home-section">
      <div className="studio-banner motion-reveal">
        <div><h2>Design Studio</h2><p>Pick a model, finish, and storage for your concept Galaxy.</p></div>
        <div className="action-row"><Action to="studio" primary>Build your Galaxy</Action><Action to="launch">Revisit the launch</Action></div>
      </div>
    </section>
  </>;
}
