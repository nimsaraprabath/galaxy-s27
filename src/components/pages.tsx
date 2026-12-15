import Link from 'next/link';
import { finishes, models, pageName, path, sections, stories } from '../catalog';
import { Action, Art, Icon, Intro, Related } from './ui';
import { AIDemo, Compare, Gallery, Launch, PhoneLab, Studio, ZoomDemo } from './experiences';

type Model = typeof models[number];

const modelNotes: Record<string, string> = {
  'galaxy-s27':'A bright 6.3-inch display and compact frame make it easy to carry. Its dedicated 3× lens gives everyday portraits a little more room to breathe.',
  'galaxy-s27-plus':'A larger 6.7-inch panel gives video, games and split-screen apps more room. Its 5,000 mAh concept battery is sized for longer sessions.',
  'galaxy-s27-edge':'A new addition to the concept lineup. The 5.8 mm frame pairs a near-borderless 6.7-inch screen with a 200 MP main camera in a 162 g design.',
  'galaxy-s27-ultra':'A titanium flagship with a 200 MP main camera, dedicated 5× telephoto and a pen built into the frame. Made for the shot you want to keep and the edit you want to finish.',
};

const artDescriptions: Record<string, string> = {
  camera:'A close-up of violet titanium camera rings and optical glass', ai:'Violet glass ribbons and pinpoints of light', night:'An illustrative violet aurora above an alpine lake', design:'A violet titanium Galaxy concept phone and S Pen in profile',
};

const oneUIReference = 'https://oneui-one.vercel.app/';

export function ModelCards() {
  return <div className="model-grid">{models.map(model => <Link className="model-card" key={model.slug} href={path(model.slug)}><div className="model-art"><Art name={model.slug} alt={`${model.name} in ${model.finish}`}/></div><div className="model-copy"><h3>{model.name}</h3><p>{model.line}</p></div></Link>)}</div>;
}

function ModelPage({model}: {model: Model}) {
  const ultra = model.slug === 'galaxy-s27-ultra';
  const edge = model.slug === 'galaxy-s27-edge';
  return <>
    <section className={`product-hero ${ultra ? 'ultra-hero' : ''}`}><div className="shell product-layout">
      <div className="product-copy"><p className="eyebrow">{edge ? 'NEW MODEL CONCEPT' : 'GALAXY S27 SERIES'}</p><h1>{model.name}</h1><p className="product-tagline">{model.line}</p><p className="lede">{modelNotes[model.slug]}</p><div className="action-row"><Action to={`/studio/?model=${model.slug}`} primary>Configure concept</Action><Action to="compare">Compare models</Action></div></div>
      <div className="product-art"><Art name={ultra ? 'hero-mobile' : model.slug} alt={`${model.name} concept render in ${model.finish}`} eager/><span>{model.finish}</span></div>
    </div></section>
    <section className="shell section-pad"><h2>Concept specifications</h2><dl className="spec-grid">{[['Display',model.display],['Main camera',model.camera],['Telephoto',model.zoom],['Battery',model.battery],['Thickness',model.depth],['Weight',model.weight],['Chip',model.chip],['Storage',model.storage.join(' / ')],['S Pen',model.pen === '—' ? 'No built-in pen' : model.pen]].map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></section>
    <Related pages={edge ? ['design','battery','one-ui'] : ['camera','one-ui','finishes']}/>
  </>;
}

function SeriesPage() {
  return <><Intro label="THE GALAXY LINEUP" title="Four ways to go Galaxy.">Meet S27, S27+, the new S27 Edge and S27 Ultra. Each concept makes a different choice about size, reach and the way it fits in your hand.</Intro><div className="shell"><div className="lineup-art"><Art name="lineup" alt="The four S27 concept phones in graphite, silver, blue and violet" eager/></div><ModelCards/><div className="edge-promo"><div><p className="eyebrow">GALAXY S27 EDGE</p><h2>A flagship drawn thinner.</h2><p>A 5.8 mm concept with a full 6.7-inch display.</p></div><Action to="galaxy-s27-edge" primary>Meet Galaxy S27 Edge</Action></div></div><Related pages={['compare','studio','design']}/></>;
}

function FeatureVisual({art}: {art: string}) {
  if (art === 'ui') return <div className="feature-visual ui-visual" aria-hidden="true">
    <div className="mini-phone">
      <span>Tuesday, Dec 15</span>
      <b className="mini-clock">09:41</b>
      <div className="mini-card"><Icon name="sun" size={18}/> 24° · Clear</div>
      <div className="mini-card"><Icon name="calendar" size={18}/> 10:00 · Design review</div>
    </div>
  </div>;
  if (art === 'display') return <div className="feature-visual display-visual"><Art name="hero-mobile" alt="The S27 Ultra concept display with a violet light wallpaper" eager/></div>;
  if (art === 'chip' || art === 'battery') return <div className={`feature-visual ${art}-visual`} aria-hidden="true"><div className="engineering"><Icon name={art} size={44}/><strong>{art === 'chip' ? 'X1 Pro' : '5,500'}</strong><span>{art === 'chip' ? 'FOR GALAXY' : 'mAh · ULTRA'}</span></div></div>;
  return <div className="feature-visual"><Art name={art} alt={artDescriptions[art]} eager/></div>;
}

function StoryPage({slug}: {slug: string}) {
  const [label,title,description,art,details,related] = stories[slug];
  const demo = ['now-brief','writing-assist','live-translate','photo-assist'].includes(slug);
  return <>
    <section className="shell story-hero"><div className="story-copy"><p className="eyebrow">{label}</p><h1>{title}</h1><p className="lede">{description}</p>{(slug === 'one-ui' || slug === 'galaxy-ai') && <div className="action-row"><Action to={slug === 'one-ui' ? 'one-ui-lab' : 'writing-assist'} primary>{slug === 'one-ui' ? 'Try One UI Lab' : 'Try Writing Assist'}</Action></div>}</div><FeatureVisual art={art}/></section>
    {demo && <section className="shell demo-section"><AIDemo kind={slug}/></section>}
    {slug === 'space-zoom' && <section className="shell demo-section"><ZoomDemo/></section>}
    <section className="shell story-details" aria-label={`${label} features`}>{details.map(([heading,copy]) => <article key={heading}><h2>{heading}</h2><p>{copy}</p></article>)}</section>
    <Related pages={related}/>
  </>;
}

function Directory() {
  return <><Intro label="SITE DIRECTORY" title="Explore all 30 pages.">Find a Galaxy model, hardware feature, software demo or launch experience.</Intro><div className="shell directory-grid page-directory">{sections.map(([section,pages]) => <section key={section}><h2>{section}</h2><ul>{pages.map(page => <li key={page}><Link href={path(page)}>{pageName(page)}</Link></li>)}</ul></section>)}</div></>;
}

function FAQ() {
  const questions = [
    ['Are these official Samsung products?', 'This is an independent competition entry. Galaxy S27 devices and One UI 9.6 specifications on this site are fictional proposals.'],
    ['Which device is new to this concept?', 'Galaxy S27 Edge is a 5.8 mm flagship proposal with a 6.7-inch display. See the Edge page for its full concept specifications.'],
    ['How do the AI demos work?', 'The four browser demos use sample schedules, draft rewrites, translations and a color treatment. The examples run locally without a connection to an AI service.'],
    ['Do you collect my design choices?', 'Design Studio keeps a saved configuration in your browser. You can also download a plain-text copy or clear the saved design.'],
    ['Can I buy one of the phones?', 'Design Studio is a concept configurator. The displayed price is illustrative, and the site has no checkout or order system.'],
    ['Were the gallery images taken with an S27?', 'The gallery contains original generated concept visuals, including an illustrative Nightography scene.'],
  ];
  return <><Intro label="ABOUT THIS PROJECT" title="Frequently asked questions.">Details about the concept, its demos and how Design Studio works.</Intro><div className="shell faq">{questions.map(([question,answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div><Related pages={['directory','series','studio']}/></>;
}

export function ContentPage({slug}: {slug: string}) {
  const model = models.find(item => item.slug === slug);
  if (model) return <ModelPage model={model}/>;
  if (stories[slug]) return <StoryPage slug={slug}/>;

  switch (slug) {
    case 'series': return <SeriesPage/>;
    case 'compare': return <><Intro label="SIDE BY SIDE" title="Compare the S27 Series.">Choose two devices to compare their proposed hardware, camera systems and storage.</Intro><Compare/><Related pages={['series','studio','finishes']}/></>;
    case 'finishes': return <><Intro label="MATERIALS & FINISHES" title="Four shades of Galaxy.">A palette that runs from soft titanium violet to deep graphite.</Intro><div className="shell finish-grid">{finishes.map(finish => <figure key={finish.name}><div className="finish-panel" style={{background:`linear-gradient(147deg,${finish.hue},${finish.color} 46%,${finish.background})`}}/><figcaption><h2>{finish.name}</h2><p>{models.find(model => model.finish === finish.name)?.name} signature finish</p></figcaption></figure>)}</div><Related pages={['studio','design','series']}/></>;
    case 'gallery': return <><Intro label="CONCEPT IMAGERY" title="The S27 gallery.">Explore the device renders and an illustrative Nightography scene at full size.</Intro><Gallery/><Related pages={['camera','nightography','photo-assist']}/></>;
    case 'one-ui-lab': return <>
      <Intro label="INTERACTIVE SOFTWARE CONCEPT" title="Explore One UI.">Try the One UI Web OS reference, then use the controls in our One UI 9.6 concept preview.</Intro>
      <section className="shell reference-lab" aria-labelledby="reference-title">
        <div className="reference-heading">
          <h2 id="reference-title">One UI Web OS</h2>
          <a className="button secondary" href={oneUIReference} target="_blank" rel="noreferrer">Open simulator in a new tab</a>
        </div>
        <iframe src={oneUIReference} title="One UI Web OS reference simulator" loading="lazy"
          sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"/>
      </section>
      <PhoneLab/>
      <Related pages={['one-ui','now-brief','security']}/>
    </>;
    case 'launch': return <><Intro label="GALAXY S27 SERIES" title="The launch experience.">Step through the reveal, from the violet titanium flagship to the thinner S27 Edge and the software they share.</Intro><Launch/><Related pages={['series','one-ui','studio']}/></>;
    case 'studio': return <><Intro label="GALAXY DESIGN STUDIO" title="Build your S27.">Choose a model, finish and storage, then save or download your concept configuration.</Intro><Studio/><Related pages={['compare','finishes','series']}/></>;
    case 'faq': return <FAQ/>;
    case 'directory': return <Directory/>;
    default: return null;
  }
}
