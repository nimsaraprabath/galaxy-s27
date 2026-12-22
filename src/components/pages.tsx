import Link from 'next/link';
import { finishes, heritage, models, pageName, path, sections, stories, ultra, vision } from '../catalog';
import { Action, Art, Icon, Intro, Related } from './ui';
import { AIDemo, Compare, Gallery, Launch, Studio, ZoomDemo } from './experiences';
import { VisionPage, VisionSpotlight } from './vision';
import { UltraDetails } from './ultra-details';
import { OneUIReference } from './one-ui-reference';
import { HeritagePage } from './heritage';
import { InteriorGuide, PageJump } from './interior-guide';
import { CameraPlanner } from './camera-planner';
import { GalaxyFinder } from './galaxy-finder';
import { GalaxyLabs } from './galaxy-labs';
import { MyGalaxy } from './my-galaxy';
import { GalaxyAdvisor } from './galaxy-advisor';
import { LineupExplorer } from './lineup-explorer';
import { BatteryLab } from './battery-lab';
import { ProductNavigation, ProductInsights } from './product-navigation';

type Model = typeof models[number];

const modelNotes: Record<string, string> = {
  'galaxy-s27':'A bright 6.3-inch display and compact frame make it easy to carry. Its dedicated 3× lens gives everyday portraits a little more room to breathe.',
  'galaxy-s27-plus':'A larger 6.7-inch panel gives video, games and split-screen apps more room. Its 5,000 mAh concept battery is sized for longer sessions.',
  'galaxy-s27-edge':'A new addition to the concept lineup. The 5.8 mm frame pairs a near-borderless 6.7-inch screen with a 200 MP main camera in a 162 g design.',
  'galaxy-s27-ultra':'A titanium flagship with a 200 MP main camera, dedicated 5× telephoto and a pen built into the frame. Made for the shot you want to keep and the edit you want to finish.',
};

const artDescriptions: Record<string, string> = {
  camera:'Titanium Violet Galaxy S27 Ultra showing its rear camera system', ai:'Violet glass ribbons and pinpoints of light', night:'An illustrative violet aurora above an alpine lake', design:'Titanium Violet Galaxy S27 Ultra with its S Pen',
};

export function ModelCards() {
  return <div className="model-grid">{models.map(model => <Link className="model-card" key={model.slug} href={path(model.slug)}><div className="model-art"><Art name={model.image} alt={`${model.name} in ${model.finish}`}/></div><div className="model-copy"><h3>{model.name}</h3><p>{model.line}</p></div></Link>)}</div>;
}

function ModelPage({model}: {model: Model}) {
  const isUltra = model.slug === ultra.slug;
  const edge = model.slug === 'galaxy-s27-edge';
  return <>
    <section className={`product-hero ${isUltra ? 'ultra-hero' : ''}`}><div className="shell product-layout">
      <div className="product-copy"><p className="eyebrow">{edge ? 'NEW MODEL CONCEPT' : 'GALAXY S27 SERIES'}</p><h1>{model.name}</h1><p className="product-tagline">{model.line}</p><p className="lede">{modelNotes[model.slug]}</p><div className="action-row"><Action to={`/studio/?model=${model.slug}`} primary>Configure concept</Action><Action to={`/compare/?model=${model.slug}`}>Compare models</Action></div></div>
      <div className="product-art"><Art name={model.image} alt={`${model.name} concept render in ${model.finish}`} eager/><span>{model.finish}</span></div>
    </div></section>
    <ProductNavigation slug={model.slug} items={[...(isUltra?[['ultra-details','Design'] as const]:[]),['product-insights','Engineering'],['field-guide','In everyday use'],['concept-specs','Specifications']]}/>
    {isUltra && <UltraDetails/>}
    <ProductInsights slug={model.slug}/>
    <InteriorGuide slug={model.slug} device/>
    <section className="shell section-pad interior-anchor" id="concept-specs"><h2>Concept specifications</h2><dl className="spec-grid">{[['Display',model.display],['Main camera',model.camera],['Telephoto',model.zoom],['Battery',model.battery],['Thickness',model.depth],['Weight',model.weight],['Chip',model.chip],['Storage',model.storage.join(' / ')],['S Pen',model.pen === '—' ? 'No built-in pen' : model.pen]].map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></section>
    <Related pages={edge ? ['design','battery','one-ui'] : ['camera','one-ui','finishes']}/>
  </>;
}

function SeriesPage() {
  return <><Intro label="THE GALAXY LINEUP" title="Find your Galaxy.">Explore the Galaxy S27 Series and the new three-display Galaxy Heritage foldable concept.</Intro><div className="shell"><div className="action-row series-actions"><Action to="find-your-galaxy" primary>Try Galaxy Finder</Action><Action to="compare">Compare models</Action></div><LineupExplorer/></div><VisionSpotlight/><Related pages={['compare','studio',heritage.slug]}/></>;
}

function FeatureVisual({art}: {art: string}) {
  if (art === 'display') return <div className="feature-visual display-visual"><Art name={ultra.image} alt="The S27 Ultra concept display with a blue-gray wallpaper" eager/></div>;
  if (art === 'chip' || art === 'battery') return <div className={`feature-visual ${art}-visual`} aria-hidden="true"><div className="engineering"><Icon name={art} size={44}/><strong>{art === 'chip' ? 'X1 Pro' : '5,500'}</strong><span>{art === 'chip' ? 'FOR GALAXY' : 'mAh · ULTRA'}</span></div></div>;
  return <div className="feature-visual"><Art name={art === 'camera' || art === 'design' ? ultra.image : art} alt={artDescriptions[art]} eager/></div>;
}

function StoryPage({slug}: {slug: string}) {
  const [label,title,description,art,details,related] = stories[slug];
  const demo = ['now-brief','writing-assist','live-translate','photo-assist'].includes(slug);
  const camera = slug === 'camera';
  const battery = slug === 'battery';
  return <>
    <section className="shell story-hero"><div className="story-copy"><p className="eyebrow">{label}</p><h1>{title}</h1><p className="lede">{description}</p>{slug === 'galaxy-ai' && <div className="action-row"><Action to="writing-assist" primary>Try Writing Assist</Action></div>}</div><FeatureVisual art={art}/></section>
    <PageJump items={[
      ...((demo || slug === 'space-zoom') ? [['feature-demo','Try the demo']] as const : []),
      ...(camera ? [['shot-planner','Shot planner']] as const : []),
      ...(battery ? [['battery-lab','Battery planning lab']] as const : []),
      ['feature-details','Features'],['field-guide','In practice'],
    ]}/>
    {demo && <section id="feature-demo" className="shell demo-section interior-anchor"><AIDemo kind={slug}/></section>}
    {slug === 'space-zoom' && <section id="feature-demo" className="shell demo-section interior-anchor"><ZoomDemo/></section>}
    {camera && <CameraPlanner/>}
    {battery && <div id="battery-lab" className="interior-anchor"><BatteryLab/></div>}
    <section id="feature-details" className="shell story-details interior-anchor" aria-label={`${label} features`}>{details.map(([heading,copy]) => <article key={heading}><h2>{heading}</h2><p>{copy}</p></article>)}</section>
    <InteriorGuide slug={slug}/>
    <Related pages={related}/>
  </>;
}

function OneUIPage({lab = false}: {lab?: boolean}) {
  const [, , description, , details] = stories['one-ui'];
  return <>
    <Intro label={lab ? 'ONE UI LAB' : 'GALAXY SOFTWARE'} title="One UI Web OS.">
      Explore the lock screen, apps and Quick Panel in the live simulator below.
    </Intro>
    <PageJump items={[['simulator','Live simulator'],['field-guide','Getting around']]}/>
    <OneUIReference/>
    {!lab && <section className="shell section-pad" aria-labelledby="one-ui-concept-title">
      <div className="section-heading">
        <div><h2 id="one-ui-concept-title">One UI 9.6 concept</h2><p className="lede">{description}</p></div>
      </div>
      <div className="story-details">
        {details.map(([heading, copy]) => <article key={heading}><h3>{heading}</h3><p>{copy}</p></article>)}
      </div>
    </section>}
    <InteriorGuide slug="one-ui"/>
    <Related pages={lab ? ['one-ui','now-brief','galaxy-heritage'] : ['now-brief','security','galaxy-heritage']}/>
  </>;
}

function Directory() {
  return <><Intro label="SITE DIRECTORY" title="Explore the launch.">Find a Galaxy model, hardware feature, software demo or launch experience.</Intro><div className="shell directory-grid page-directory">{sections.map(([section,pages]) => <section key={section}><h2>{section}</h2><ul>{pages.map(page => <li key={page}><Link href={path(page)} prefetch={false}>{pageName(page)}</Link></li>)}</ul></section>)}</div></>;
}

function FAQ() {
  const questions = [
    ['Are these official Samsung products?', 'This is an independent competition entry. Galaxy S27 devices and One UI 9.6 specifications on this site are fictional proposals.'],
    ['What is Galaxy Heritage?', 'Galaxy Heritage is a book-fold concept with a full cover display, an inner canvas and a small rear Glance screen. The Heritage page lets you try all three.'],
    ['How do the AI demos work?', 'The four browser demos use sample schedules, draft rewrites, translations and a color treatment. The examples run locally without a connection to an AI service.'],
    ['Do you collect my design choices?', 'Design Studio keeps a saved configuration in your browser. You can also download a plain-text copy or clear the saved design.'],
    ['Can I buy one of the phones?', 'Design Studio is a concept configurator. The displayed price is illustrative, and the site has no checkout or order system.'],
    ['Were the gallery images taken with an S27?', 'The gallery contains original generated concept visuals, including an illustrative Nightography scene.'],
  ];
  return <><Intro label="ABOUT THIS PROJECT" title="Frequently asked questions.">Details about the concept, its demos and how Design Studio works.</Intro><div className="shell faq">{questions.map(([question,answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div><Related pages={['directory','series','studio']}/></>;
}

export function ContentPage({slug}: {slug: string}) {
  if (slug === vision.slug) return <VisionPage/>;
  if (slug === heritage.slug) return <HeritagePage/>;
  if (slug === 'one-ui' || slug === 'one-ui-lab') return <OneUIPage lab={slug === 'one-ui-lab'}/>;
  const model = models.find(item => item.slug === slug);
  if (model) return <ModelPage model={model}/>;
  if (stories[slug]) return <StoryPage slug={slug}/>;

  switch (slug) {
    case 'series': return <SeriesPage/>;
    case 'find-your-galaxy': return <><Intro label="GALAXY FINDER" title="Find your Galaxy.">Choose a priority and a budget. Explore the matches, then shortlist two phones to compare.</Intro><GalaxyFinder/><Related pages={['compare','series','studio']}/></>;
    case 'compare': return <><Intro label="SIDE BY SIDE" title="Compare Galaxy concepts.">Choose two devices to compare their proposed hardware, camera systems and storage.</Intro><Compare/><Related pages={['find-your-galaxy','studio','finishes']}/></>;
    case 'finishes': return <><Intro label="MATERIALS & FINISHES" title="The Galaxy finishes.">Explore the six signature finishes, from Titanium Violet to Heritage’s Jade Titanium.</Intro><div className="shell finish-grid">{finishes.map(finish => <figure key={finish.name}><div className="finish-panel" style={{background:`linear-gradient(147deg,${finish.hue},${finish.color} 46%,${finish.background})`}}/><figcaption><h2>{finish.name}</h2><p>{models.find(model => model.finish === finish.name)?.name} signature finish</p></figcaption></figure>)}</div><Related pages={['studio','design','series']}/></>;
    case 'gallery': return <><Intro label="CONCEPT IMAGERY" title="The S27 gallery.">Explore the device renders and an illustrative Nightography scene at full size.</Intro><Gallery/><Related pages={['camera','nightography','photo-assist']}/></>;
    case 'launch': return <><Intro label="GALAXY LAUNCH" title="The launch experience.">Step through the S27 Series reveal, meet Galaxy Heritage, and explore the camera and software concepts.</Intro><Launch/><Related pages={['series','one-ui','studio']}/></>;
    case 'studio': return <><Intro label="GALAXY DESIGN STUDIO" title="Build your S27.">Choose a model, finish and storage, then save or download your concept configuration.</Intro><Studio/><Related pages={['compare','finishes','series']}/></>;
    case 'my-galaxy': return <><Intro label="YOUR GALAXY SPACE" title="Make it personal.">Save, revisit and compare the concepts that interest you.</Intro><MyGalaxy/><Related pages={['galaxy-advisor','studio','galaxy-labs']}/></>;
    case 'galaxy-advisor': return <><Intro label="GALAXY ADVISOR" title="Find the right Galaxy.">Choose your priorities and budget for an interactive recommendation based on the six concept devices.</Intro><GalaxyAdvisor/><Related pages={['my-galaxy','find-your-galaxy','compare']}/></>;
    case 'galaxy-labs': return <><Intro label="GALAXY LABS" title="Make it yours.">Ask about Galaxy concepts, estimate storage, edit a photo and extract key points from your notes.</Intro><GalaxyLabs/><Related pages={['galaxy-ai','series','studio']}/></>;
    case 'faq': return <FAQ/>;
    case 'directory': return <Directory/>;
    default: return null;
  }
}
