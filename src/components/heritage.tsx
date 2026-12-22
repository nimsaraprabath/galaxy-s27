import { heritage, heritageDisplays } from '../catalog';
import { Action, Art, Related } from './ui';
import { HeritageDemo } from './heritage-demo';
import { InteriorGuide } from './interior-guide';
import { ProductNavigation, ProductInsights } from './product-navigation';

const heritageAlt = 'Jade Titanium Galaxy Heritage concept opened to its inner display, alongside a rear view showing the Glance screen';

export function HeritageSpotlight() {
  return <section className="shell home-section heritage-home" aria-labelledby="heritage-spotlight-title">
    <div className="heritage-home-stage motion-reveal">
      <div className="heritage-home-copy">
        <p className="eyebrow">THE NEW GALAXY FOLDABLE CONCEPT</p>
        <h2 id="heritage-spotlight-title">{heritage.name}</h2>
        <p>Start on the cover. Unfold to work across two apps. Check the rear display with the phone face down.</p>
        <Action to={heritage.slug} primary>Meet Galaxy Heritage</Action>
      </div>
      <Art name={heritage.image} alt={heritageAlt}/>
    </div>
    <dl className="heritage-display-strip">
      {heritageDisplays.map(display => <div key={display.name}><dt>{display.name} display</dt><dd>{display.size}</dd></div>)}
    </dl>
  </section>;
}

export function HeritagePage() {
  const specs = [
    ...heritageDisplays.map(display => [`${display.name} display`, `${display.size} OLED`]),
    ['Main camera',heritage.camera], ['Battery',heritage.battery], ['Folded thickness',heritage.depth],
    ['Weight',heritage.weight], ['Storage',heritage.storage.join(' / ')], ['Finish',heritage.finish],
  ];

  return <div className="heritage-page">
    <header className="heritage-hero">
      <div className="shell heritage-hero-layout">
        <div className="heritage-hero-copy">
          <p className="eyebrow">SAMSUNG · INDEPENDENT PRODUCT CONCEPT</p>
          <h1>{heritage.name}</h1>
          <p>A book-fold phone with three displays. The cover is ready in your hand, the canvas opens for two apps, and Glance keeps controls in view when the phone is face down.</p>
          <div className="action-row">
            <a href="#heritage-demo" className="button primary">Try the displays</a>
            <Action to={`/studio/?model=${heritage.slug}`}>Configure concept</Action>
          </div>
        </div>
        <figure>
          <Art name={heritage.image} alt={heritageAlt} priority/>
          <figcaption>{heritage.finish}</figcaption>
        </figure>
      </div>
    </header>
    <ProductNavigation slug={heritage.slug} items={[['heritage-displays','Three displays'],['heritage-demo','Display demo'],['product-insights','Engineering'],['field-guide','In everyday use'],['heritage-specs','Specifications']]}/>
    <section className="shell heritage-section interior-anchor" id="heritage-displays" aria-labelledby="heritage-displays-title">
      <div className="heritage-heading"><h2 id="heritage-displays-title">Three displays, three jobs.</h2></div>
      <div className="heritage-display-grid">
        {heritageDisplays.map(display => <article key={display.name} className="motion-reveal">
          <Art name={display.image} alt={display.alt}/>
          <div><h3>{display.size} {display.name}</h3><p>{display.copy}</p></div>
        </article>)}
      </div>
    </section>
    <HeritageDemo/>
    <ProductInsights slug={heritage.slug}/>
    <InteriorGuide slug={heritage.slug} device/>
    <section className="shell heritage-section interior-anchor" id="heritage-specs" aria-labelledby="heritage-specs-title">
      <div className="section-heading">
        <h2 id="heritage-specs-title">Concept specifications</h2>
        <Action to={`/compare/?model=${heritage.slug}`}>Compare with Ultra</Action>
      </div>
      <dl className="spec-grid">{specs.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    <Related pages={['one-ui','launch','gallery']}/>
  </div>;
}
