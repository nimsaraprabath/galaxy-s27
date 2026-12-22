import { vision } from '../catalog';
import { Action, Art, Related } from './ui';
import { VisionCapture } from './vision-capture';
import { InteriorGuide } from './interior-guide';
import { ProductNavigation, ProductInsights } from './product-navigation';

export function VisionSpotlight() {
  return <section className="shell home-section" aria-labelledby="vision-spotlight-title">
    <div className="vision-spotlight motion-reveal">
      <div className="vision-spotlight-copy">
        <p className="eyebrow">NEW FLAGSHIP CONCEPT</p>
        <h2 id="vision-spotlight-title">{vision.name}</h2>
        <p>A textured two-stage Capture Key puts focus and capture under one finger.</p>
        <Action to={vision.slug} primary>Meet Galaxy S27 Vision</Action>
      </div>
      <Art name={vision.image} alt="Front and rear of the Titanium Bronze Galaxy S27 Vision concept"/>
    </div>
  </section>;
}

export function VisionPage() {
  const specs = [
    ['Display',vision.display],['Main camera',vision.camera],['Telephoto',vision.zoom],
    ['Battery',vision.battery],['Thickness',vision.depth],['Weight',vision.weight],
    ['Chip',vision.chip],['Storage',vision.storage.join(' / ')],['Finish',vision.finish],
  ];

  return <div className="vision-page">
    <header className="vision-hero">
      <div className="shell vision-hero-layout">
        <div className="vision-hero-copy">
          <p className="eyebrow">SAMSUNG · INDEPENDENT PRODUCT CONCEPT</p>
          <h1>{vision.name}</h1>
          <p className="vision-tagline">{vision.line}</p>
          <p>A two-stage Capture Key, three rear lenses, and One UI 9.6 controls designed for shooting one-handed.</p>
          <div className="action-row">
            <a href="#capture-lab" className="button primary">Try the Capture Key</a>
            <Action to={`/studio/?model=${vision.slug}`}>Configure concept</Action>
          </div>
        </div>
        <figure className="vision-hero-art">
          <Art name={vision.image} alt="Front and rear of the Titanium Bronze concept, with three camera rings and a textured shutter button" priority/>
          <figcaption>{vision.finish}</figcaption>
        </figure>
      </div>
    </header>
    <ProductNavigation slug={vision.slug} items={[['camera-hardware','Camera hardware'],['capture-lab','Capture Key demo'],['product-insights','Engineering'],['field-guide','In everyday use'],['vision-specs','Specifications']]}/>
    <section className="shell vision-section vision-hardware interior-anchor" id="camera-hardware" aria-labelledby="hardware-title">
      <figure className="vision-optics motion-reveal">
        <div className="vision-optics-crop"><Art name={vision.image} alt="Close view of the Vision’s three rear camera rings"/></div>
        <figcaption>Triple-camera system · Concept render</figcaption>
      </figure>
      <div className="vision-hardware-copy motion-reveal">
        <p className="eyebrow">CAMERA HARDWARE</p>
        <h2 id="hardware-title">Built for the shot.</h2>
        <dl>
          <div><dt>Two-stage Capture Key</dt><dd>A light press locks focus. A full press takes the shot, keeping your grip steady.</dd></div>
          <div><dt>Three rear lenses</dt><dd>Use the ultrawide for the whole scene, the 200 MP main camera for detail, or the 5× optical telephoto to close the distance.</dd></div>
          <div><dt>One UI 9.6 camera controls</dt><dd>Lens selection and exposure sit beside the shutter so you can adjust them with your thumb.</dd></div>
        </dl>
      </div>
    </section>
    <VisionCapture/>
    <ProductInsights slug={vision.slug}/>
    <InteriorGuide slug={vision.slug} device/>
    <section className="shell vision-section interior-anchor" id="vision-specs" aria-labelledby="vision-specs-title">
      <div className="vision-section-heading">
        <h2 id="vision-specs-title">Concept specifications</h2>
        <Action to={`/compare/?model=${vision.slug}`}>Compare Vision and Ultra</Action>
      </div>
      <dl className="spec-grid">{specs.map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    <Related pages={['one-ui','photo-assist','gallery']}/>
  </div>;
}
