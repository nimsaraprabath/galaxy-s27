import Link from 'next/link';
import { edge, ultra, vision } from '../catalog';
import { Action, Art, Icon } from '../components/ui';
import { GalaxyCollection } from '../components/galaxy-collection';
import { VisionSpotlight } from '../components/vision';
import { HeritageSpotlight } from '../components/heritage';
import { UltraDetails } from '../components/ultra-details';
import { AIPreview } from '../components/ai-preview';

const ultraSpecs = [
  ['200 MP', 'Main camera'],
  ['5×', 'Optical telephoto'],
  ['6.9″', 'QHD+ display'],
  ['S Pen', 'Built-in'],
] as const;

const features = [
  {
    route:'/camera/',
    image:ultra.image,
    alt:'Titanium Violet Galaxy S27 Ultra with its four camera rings',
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
    image:ultra.image,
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
          <p className="flagship-lede">Precision titanium. A 200 MP camera. The next chapter of Galaxy.</p>
          <div className="action-row">
            <Action to="galaxy-s27-ultra" primary>Explore the Ultra</Action>
            <Action to="launch"><Icon name="play" size={16}/> Launch experience</Action>
          </div>
        </div>
        <figure className="flagship-figure">
          <picture>
            <Art name={ultra.image} alt="Titanium Violet Galaxy S27 Ultra shown from the front and back with its S Pen" priority/>
          </picture>
          <figcaption>Titanium Violet</figcaption>
        </figure>
      </div>
    </section>

    <nav className="home-explore-bar" aria-label="Explore homepage sections"><div className="shell"><a href="#lineup-title">Galaxy lineup</a><a href="#night-title">Nightography</a><a href="#premium-ai-title">Galaxy AI</a><a href="#materials-title">Craft & engineering</a><a href="#labs-home-title">Galaxy Labs</a><Link href="/studio/">Design Studio <span aria-hidden="true">↗</span></Link></div></nav>

    <section className="flagship-specs" aria-label="Galaxy S27 Ultra concept highlights">
      <dl className="shell">
        {ultraSpecs.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>

    <section className="premium-night" aria-labelledby="night-title">
      <Art name="night" alt="Violet aurora and its reflection above an alpine lake"/>
      <div className="shell"><div className="premium-night-copy">
        <p className="eyebrow">Nightography</p>
        <h2 id="night-title">After the sun sets.</h2>
        <p>Explore how the Galaxy camera concept brings the color, movement and detail of the night into focus.</p>
        <div className="action-row"><Action to="nightography" primary>Explore Nightography</Action><Action to="gallery">View the gallery</Action></div>
      </div></div>
    </section>

    <HeritageSpotlight/>

    <section className="shell home-section" aria-labelledby="advisor-home-title"><div className="studio-banner"><div><p className="eyebrow">Personalized recommendations</p><h2 id="advisor-home-title">There’s a Galaxy for you.</h2><p>Balance your budget, camera, battery, display and portability preferences to find your strongest match.</p></div><div className="action-row"><Action to="galaxy-advisor" primary>Find my Galaxy</Action><Action to="my-galaxy">My workspace</Action></div></div></section>

    <section className="shell home-section" aria-labelledby="lineup-title">
      <div className="section-heading motion-reveal">
        <h2 id="lineup-title">The Galaxy S27 lineup</h2>
        <div className="action-row"><Action to="find-your-galaxy" primary>Try Galaxy Finder</Action><Action to="series">Browse all devices</Action><Action to="compare">Compare models</Action></div>
      </div>
      <GalaxyCollection/>
    </section>

    <section className="shell home-section" aria-labelledby="edge-home-title">
      <div className="edge-editorial motion-reveal">
        <Art name={edge.image} alt="Dusk Blue Galaxy S27 Edge concept"/>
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

    <AIPreview/>

    <section className="shell home-section" aria-labelledby="labs-home-title"><div className="studio-banner"><div><p className="eyebrow">Galaxy Labs</p><h2 id="labs-home-title">More ways to create.</h2><p>Try the Galaxy Assistant, photo editor, storage planner and notes assistant.</p></div><Action to="galaxy-labs" primary>Open Galaxy Labs</Action></div></section>

    <section className="shell premium-materials" aria-labelledby="materials-title">
      <div className="premium-heading"><p className="eyebrow">Craft & engineering</p><h2 id="materials-title">Considered in every detail.</h2><p>Explore the materials, optics and engineering behind the concept.</p></div>
      <div className="premium-material-grid">
        <article className="premium-material-card">
          <Art name={ultra.image} alt="Titanium Violet Galaxy S27 Ultra with its S Pen"/>
          <p className="eyebrow">Industrial design</p><h3>Precision in your hand.</h3><p>Satin textures, clean lines and carefully balanced profiles.</p><div><Action to="design">Explore the design</Action></div>
        </article>
        <article className="premium-material-card">
          <Art name={vision.image} alt="Titanium Bronze Galaxy S27 Vision with its three rear cameras"/>
          <p className="eyebrow">Optical engineering</p><h3>Made for the moment.</h3><p>Discover the lenses and dedicated camera controls.</p><div><Action to="camera">Explore camera technology</Action></div>
        </article>
      </div>
    </section>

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
        <div><h2>Plan your battery usage</h2><p>Compare estimated charge across the six devices for your usage pattern.</p></div>
        <Action to="/battery/#battery-lab" primary>Try the battery lab</Action>
      </div>
    </section>

    <section className="shell home-section">
      <div className="studio-banner motion-reveal">
        <div><h2>Design Studio</h2><p>Pick a model, finish, and storage for your concept Galaxy.</p></div>
        <div className="action-row"><Action to="studio" primary>Build your Galaxy</Action><Action to="launch">Revisit the launch</Action></div>
      </div>
    </section>
    <section className="premium-end" aria-labelledby="premium-end-title">
      <div className="shell"><p className="eyebrow">Galaxy experience</p><h2 id="premium-end-title">Find the Galaxy for you.</h2><p>Explore six independent device concepts, compare their specifications, and design your own configuration.</p><div className="action-row"><Action to="galaxy-advisor" primary>Find your Galaxy</Action><Action to="series">Explore the lineup</Action></div></div>
    </section>
  </>;
}
