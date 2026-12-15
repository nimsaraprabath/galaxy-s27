'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { finishes, heritage, models, vision } from '../catalog';
import { Action, Art, Icon } from './ui';

const specs = [ ['Display','display'], ['Thickness','depth'], ['Weight','weight'], ['Main camera','camera'], ['Telephoto','zoom'], ['Chip','chip'], ['Battery','battery'], ['Storage','storage'], ['S Pen','pen'] ] as const;

export function Compare() {
  const [first,setFirst] = useState(2);
  const [second,setSecond] = useState(3);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('model');
    const index = models.findIndex(model => model.slug === requested);
    if (index !== -1) setFirst(index);
  }, []);
  const selected = [models[first],models[second]];
  return <section className="shell" aria-label="Device comparison"><div className="comparison">
    <div className="compare-pickers">{selected.map((model,index) => <div key={index}><label htmlFor={`compare-${index}`}>Device {index + 1}</label><select id={`compare-${index}`} value={index === 0 ? first : second} onChange={event => (index === 0 ? setFirst : setSecond)(Number(event.target.value))}>{models.map((item,itemIndex) => <option key={item.slug} value={itemIndex}>{item.name}</option>)}</select><Art name={model.slug} alt={`${model.name} concept render`}/><Action to={model.slug}>View details</Action></div>)}</div>
    <table><caption className="sr-only">Proposed Galaxy S27 specifications</caption><thead><tr><th scope="col">Feature</th>{selected.map((item,index) => <th key={index} scope="col">{item.name}</th>)}</tr></thead><tbody>{specs.map(([label,key]) => <tr key={key}><th scope="row">{label}</th>{selected.map((model,index) => <td key={index}>{key === 'storage' ? model.storage.join(' / ') : model[key]}</td>)}</tr>)}</tbody></table>
  </div></section>;
}

const savedKey = 'galaxy-s27-configuration';
const money = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
type Build = {model: string; finish: string; storage: string};

function finishesFor(model: typeof models[number]) {
  if (model.slug === vision.slug || model.slug === heritage.slug) {
    return finishes.filter(finish => finish.name === model.finish);
  }
  return finishes.filter(finish => finish.name !== vision.finish && finish.name !== heritage.finish);
}

export function Studio() {
  const [model,setModel] = useState(models[3]);
  const [finish,setFinish] = useState(finishes[0]);
  const [storage,setStorage] = useState('256 GB');
  const [status,setStatus] = useState('');
  const [saved,setSaved] = useState<Build | null>(null);

  useEffect(() => {
    let existing: Build | null = null;
    try { existing = JSON.parse(localStorage.getItem(savedKey) ?? 'null'); } catch { /* Storage can be unavailable. */ }
    const savedModel = models.find(item => item.slug === existing?.model);
    const savedFinish = savedModel && finishesFor(savedModel).find(item => item.name === existing?.finish);
    const savedStorage = existing?.storage;
    if (existing && savedModel && savedFinish && savedStorage && savedModel.storage.includes(savedStorage)) setSaved(existing);
    const requested = models.find(item => item.slug === new URLSearchParams(window.location.search).get('model'));
    if (requested) {
      setModel(requested);
      setStorage(requested.storage[0]);
      setFinish(finishes.find(item => item.name === requested.finish) ?? finishes[0]);
    } else if (savedModel && savedFinish && savedStorage && savedModel.storage.includes(savedStorage)) {
      setModel(savedModel);
      setFinish(savedFinish);
      setStorage(savedStorage);
    }
  },[]);

  const price = model.price + (storage === model.storage[0] ? 0 : storage === '1 TB' ? 260 : 120);
  const selection: Build = {model:model.slug,finish:finish.name,storage};
  const tone = finish.name === model.finish ? 'original' : finish.name.toLowerCase().split(' ').at(-1);

  function changeModel(item: typeof model) {
    setModel(item);
    if (!item.storage.includes(storage)) setStorage(item.storage[0]);
    setFinish(finishes.find(option => option.name === item.finish) ?? finishes[0]);
    setStatus('');
  }

  function saveBuild() {
    try {
      localStorage.setItem(savedKey, JSON.stringify(selection));
      setSaved(selection);
      setStatus('Configuration saved in this browser.');
    } catch { setStatus('Browser storage is unavailable. You can still download this configuration.'); }
  }

  function clearBuild() {
    try {
      localStorage.removeItem(savedKey);
      setSaved(null);
      setStatus('Saved configuration cleared.');
    } catch { setStatus('Browser storage is unavailable.'); }
  }

  function downloadBuild() {
    const file = new Blob([`${model.name}\n${finish.name}\n${storage}\nIllustrative price: ${money.format(price)} USD\n\nIndependent competition concept.\n`],{type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${model.slug}-concept.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Configuration download started.');
  }

  return <div className="shell studio-grid"><div className={`studio-preview tone-${tone}`} style={{'--finish-bg':finish.background} as CSSProperties}>
    <Art name={model.slug} alt={`${model.name}, ${finish.name} finish preview`} eager/><div><h2>{model.name}</h2><p>{finish.name} · {storage}</p></div></div>
    <section className="studio-controls" aria-label="Configuration options">
      <fieldset><legend>Model</legend><div className="options">{models.map(item => <button className="option" aria-pressed={item.slug === model.slug} key={item.slug} onClick={() => changeModel(item)}>{item.name}</button>)}</div></fieldset>
      <fieldset><legend>Finish <span>{finish.name}</span></legend><div className="swatches">{finishesFor(model).map(item => <button className="swatch" key={item.name} style={{'--swatch':item.color} as CSSProperties} aria-label={item.name} title={item.name} aria-pressed={item.name === finish.name} onClick={() => {setFinish(item);setStatus('');}}/>)}</div></fieldset>
      <fieldset><legend>Storage</legend><div className="options">{model.storage.map(item => <button className="option" key={item} aria-pressed={item === storage} onClick={() => {setStorage(item);setStatus('');}}>{item}</button>)}</div></fieldset>
      <div className="studio-cost"><div><small>Illustrative price · USD</small><strong>{money.format(price)}</strong></div><div className="action-row"><button className="button primary" onClick={saveBuild}>Save build</button><button className="button secondary" onClick={downloadBuild}>Download</button></div></div>
      {saved && <button className="text-button" onClick={clearBuild}>Clear saved build</button>}
      <p className="feedback" role="status">{status}</p>
    </section>
  </div>;
}

const gallery = [
  {image:'ultra-titanium',title:'Titanium Violet',alt:'Front and back of the Galaxy S27 Ultra with an S Pen resting on slate'},
  {image:'heritage-studio',title:'Galaxy Heritage',alt:'Galaxy Heritage open to the inner canvas and folded with the rear Glance display visible'},
  {image:'galaxy-heritage',title:'Heritage cover display',alt:'Closed Galaxy Heritage showing the cover OLED in Jade Titanium'},
  {image:'lineup',title:'The original S27 lineup',alt:'S27, S27+, Edge and Ultra upright in a row'},
  {image:'vision-front-back',title:'Galaxy S27 Vision',alt:'Front and back views of the bronze Vision concept and its textured Capture Key'},
  {image:'vision-optics',title:'Vision optics',alt:'Three multicoated camera lenses set into bronze titanium'},
  {image:'vision-blue-hour',title:'Blue-hour study',alt:'Generated blue-hour scene with warm shop windows and a streetlamp reflected in wet stone'},
  {image:'ultra-optics',title:'The optical stack',alt:'Close view of the Ultra’s separate camera rings in violet titanium'},
  {image:'night',title:'Aurora study',alt:'Violet aurora reflecting over an alpine lake'},
  {image:'design',title:'A thinner profile',alt:'Thin violet smartphone side profile and a dark stylus'},
  {image:'ai',title:'Galaxy AI',alt:'Twisting glass bands lit in bright violet against a black background'},
];

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index,setIndex] = useState(0);
  const item = gallery[index];
  function change(offset: number) { setIndex(current => (current + gallery.length + offset) % gallery.length); }

  return <div className="shell"><div className="gallery-grid">{gallery.map((entry,entryIndex) => <button className="gallery-tile" key={entry.image} onClick={() => {setIndex(entryIndex); dialog.current?.showModal();}}><Art name={entry.image} alt={entry.alt}/><span>{entry.title}</span></button>)}</div>
    <dialog className="gallery-dialog" aria-labelledby="gallery-title" ref={dialog} onClick={event => {if (event.target === event.currentTarget) dialog.current?.close();}} onKeyDown={event => {if(event.key === 'ArrowLeft') change(-1); if(event.key === 'ArrowRight') change(1);}}><div className="dialog-inner"><div className="dialog-top"><h2 id="gallery-title">{item.title}</h2><button className="icon-button" aria-label="Close image" onClick={() => dialog.current?.close()}><Icon name="close"/></button></div><Art name={item.image} alt={item.alt}/><div className="dialog-top gallery-controls"><button className="button secondary" onClick={() => change(-1)}>Previous</button><span aria-live="polite">{index + 1} / {gallery.length}</span><button className="button secondary" onClick={() => change(1)}>Next</button></div></div></dialog>
  </div>;
}

const chapters = [
  ['Galaxy S27 Ultra','ultra-titanium','Violet titanium, 200 MP imaging and an integrated S Pen.','galaxy-s27-ultra'],
  ['Galaxy S27 Edge','lineup','A full-size display in a 5.8 mm concept frame.','galaxy-s27-edge'],
  [vision.name,'vision-front-back','A textured Capture Key brings two-stage focus and capture to the S27 family.',vision.slug],
  [heritage.name,'heritage-studio','A book-fold concept with a cover display, inner canvas and separate rear Glance screen.',heritage.slug],
  ['A camera after dark','night','A Nightography study in light, depth and color.','nightography'],
  ['One UI 9.6','ai','A calmer interface and everyday Galaxy AI tools.','one-ui'],
] as const;

export function Launch() {
  const [index, setIndex] = useState(0);
  const [title, image, description, page] = chapters[index];

  return <section className="shell" aria-label="Launch chapters">
    <p className="sr-only" role="status">Chapter {index + 1} of {chapters.length}. {title}</p>
    <div className="launch-stage" key={title}>
      <Art name={image} alt="" eager/>
      <div className="launch-copy">
        <h2>{title}</h2>
        <p>{description}</p>
        <Action to={page} primary>Explore chapter</Action>
      </div>
    </div>
    <div className="launch-controls">
      <span>Chapter {index + 1} of {chapters.length}</span>
      <div className="action-row">
        <button className="button secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
        <button className="button secondary" disabled={index === chapters.length - 1} onClick={() => setIndex(index + 1)}>Next chapter</button>
      </div>
    </div>
    <ol className="launch-options" aria-label="Jump to a chapter">
      {chapters.map(([name, thumbnail], itemIndex) => (
        <li key={name}>
          <button aria-pressed={index === itemIndex} onClick={() => setIndex(itemIndex)}>
            <Art name={thumbnail} alt=""/>
            <span>{name}</span>
          </button>
        </li>
      ))}
    </ol>
  </section>;
}

const phoneScreens = ['Home', 'Quick Panel', 'Now Brief', 'Settings'] as const;
const wallpapers = [
  {name:'Dusk Blue', colors:'#284972, #070f20'},
  {name:'Violet', colors:'#4e2d79, #1b122b'},
  {name:'Graphite', colors:'#4d5463, #131722'},
] as const;
type Screen = typeof phoneScreens[number];

export function PhoneLab() {
  const [screen, setScreen] = useState<Screen>('Home');
  const [focus, setFocus] = useState(false);
  const [wifi, setWifi] = useState(true);
  const [brightness, setBrightness] = useState(75);
  const [wallpaper, setWallpaper] = useState<typeof wallpapers[number]>(wallpapers[0]);
  const [evening, setEvening] = useState(false);
  const brief = evening
    ? {weather:'19° and clear', outlook:'Clear skies through the evening', event:'Focus begins at 10:00', time:'Tonight'}
    : {weather:'24° and clear', outlook:'Good weather for a walk', event:'Design review', time:'Today at 10:00'};

  function resetPreview() {
    setScreen('Home');
    setFocus(false);
    setWifi(true);
    setBrightness(75);
    setWallpaper(wallpapers[0]);
    setEvening(false);
  }

  return <section className="shell lab-grid" aria-label="One UI concept simulator">
    <div className="lab-controls">
      <h2>One UI 9.6 concept</h2>
      <p>Change the wallpaper, check a sample Now Brief or adjust the phone from Quick Panel.</p>
      <div className="options" role="group" aria-label="Simulator screens">
        {phoneScreens.map(view => <button className="option" key={view} aria-pressed={screen === view} onClick={() => setScreen(view)}>{view}</button>)}
      </div>
      <dl className="lab-state">
        <div><dt>Focus</dt><dd>{focus ? 'On' : 'Off'}</dd></div>
        <div><dt>Wi-Fi</dt><dd>{wifi ? 'Connected' : 'Off'}</dd></div>
        <div><dt>Brightness</dt><dd>{brightness}%</dd></div>
        <div><dt>Wallpaper</dt><dd>{wallpaper.name}</dd></div>
      </dl>
      <button className="text-button lab-reset" onClick={resetPreview}>Reset simulator</button>
    </div>
    <div className="phone-stage">
      <div className="sim-phone" style={{'--wallpaper':wallpaper.colors} as CSSProperties}>
        <div className="sim-dimmer" style={{opacity:(100 - brightness) * 0.006}}/>
        <div className="sim-status">
          <span>{evening ? '8:15' : '9:41'}</span>
          <span>{focus && <Icon name="moon" size={14}/>} {wifi && <Icon name="wifi" size={14}/>} <Icon name="battery" size={16}/></span>
        </div>
        <div className="sim-body">
          {screen === 'Home' && <>
            <div className="sim-date">Tuesday, Dec 15</div>
            <div className="sim-clock" aria-hidden="true">{evening ? '20:15' : '09:41'}</div>
            <h3>{evening ? 'Good evening' : 'Good morning'}</h3>
            <button className="sim-card" onClick={() => setScreen('Now Brief')}>
              <Icon name="sparkle"/><span><b>Now Brief</b><small>{brief.weather} · {brief.event}</small></span>
            </button>
            <div className="sim-apps">
              <button aria-label="Open Quick Panel" onClick={() => setScreen('Quick Panel')}><Icon name="sliders"/></button>
              <button aria-label="Open Now Brief" onClick={() => setScreen('Now Brief')}><Icon name="calendar"/></button>
              <button aria-label="Open Settings" onClick={() => setScreen('Settings')}><Icon name="settings"/></button>
            </div>
          </>}
          {screen === 'Quick Panel' && <>
            <h3>Quick Panel</h3>
            <div className="sim-toggles">
              <button aria-pressed={wifi} onClick={() => setWifi(!wifi)}><Icon name="wifi"/>Wi-Fi</button>
              <button aria-pressed={focus} onClick={() => setFocus(!focus)}><Icon name="moon"/>Focus</button>
            </div>
            <label className="sim-slider"><Icon name="sun" size={17}/> Brightness
              <input type="range" min="20" max="100" value={brightness} onChange={event => setBrightness(Number(event.target.value))}/>
            </label>
          </>}
          {screen === 'Now Brief' && <>
            <h3>Now Brief</h3>
            <div className="sim-choices" role="group" aria-label="Sample time of day">
              <button aria-pressed={!evening} onClick={() => setEvening(false)}>Morning</button>
              <button aria-pressed={evening} onClick={() => setEvening(true)}>Evening</button>
            </div>
            <div aria-live="polite">
              <div className="sim-card"><Icon name="sun"/><span><b>{brief.weather}</b><small>{brief.outlook}</small></span></div>
              <div className="sim-card"><Icon name="calendar"/><span><b>{brief.event}</b><small>{brief.time}</small></span></div>
            </div>
          </>}
          {screen === 'Settings' && <>
            <h3>Settings</h3>
            <fieldset className="sim-wallpapers">
              <legend>Wallpaper</legend>
              <div className="sim-choices">
                {wallpapers.map(option => (
                  <button key={option.name} aria-pressed={wallpaper === option} onClick={() => setWallpaper(option)}>
                    <span className="sim-wallpaper-chip" style={{background:`linear-gradient(${option.colors})`}}/>
                    {option.name}
                  </button>
                ))}
              </div>
            </fieldset>
          </>}
        </div>
        <button className="sim-home" aria-label="Return to phone home" onClick={() => setScreen('Home')}/>
      </div>
    </div>
  </section>;
}

const rewrites = {
  Concise:'Can we move tomorrow’s review to 3 p.m.? I need more time to finish the mockups.',
  Friendly:'Hey! Could we shift tomorrow’s review to 3 p.m.? A little extra time would help me get the mockups ready. Thanks!',
  Formal:'Could we reschedule tomorrow’s review to 3 p.m.? I would appreciate the additional time to complete the mockups.',
};
const translations = { French:'Quel est le chemin le plus rapide pour aller à la gare ?', Spanish:'¿Cuál es la forma más rápida de llegar a la estación?', Korean:'기차역에 가장 빨리 가려면 어떻게 가야 하나요?', Sinhala:'දුම්රිය ස්ථානයට යන්න ඉක්මන්ම මාර්ගය මොකක්ද?' };
const translationLanguages = {French:'fr',Spanish:'es',Korean:'ko',Sinhala:'si'};

export function AIDemo({kind}: {kind:string}) {
  const [tone,setTone] = useState<keyof typeof rewrites>('Concise');
  const [language,setLanguage] = useState<keyof typeof translations>('French');
  const [evening,setEvening] = useState(false);
  const [amount,setAmount] = useState(50);

  if (kind === 'photo-assist') return <div className="demo-card"><p className="eyebrow">INTERACTIVE SAMPLE</p><h2>Compare the color edit</h2><div className="photo-compare" style={{'--split':`${amount}%`} as CSSProperties}><Art name="night" alt="Original violet aurora illustration"/><Art name="night" alt="Color-treated violet aurora illustration" className="photo-warm"/><span aria-hidden="true"/></div><label className="range-label">Reveal color edit<input type="range" min="0" max="100" value={amount} onChange={event => setAmount(Number(event.target.value))}/></label></div>;
  if (kind === 'now-brief') return <div className="demo-card"><p className="eyebrow">INTERACTIVE SAMPLE</p><h2>A day with Now Brief</h2><div className="options"><button className="option" aria-pressed={!evening} onClick={() => setEvening(false)}>Morning</button><button className="option" aria-pressed={evening} onClick={() => setEvening(true)}>Evening</button></div><div className="demo-output" aria-live="polite"><h3>{evening ? 'A quiet evening ahead' : 'Your morning at a glance'}</h3><ul>{(evening ? ['Activity · 7,200 steps today','Calendar · First event tomorrow at 10:30','Routine · Focus mode at 10:00 p.m.'] : ['Weather · 24° and clear','Calendar · Design review at 10:00','Travel · Leave at 9:25 to arrive early']).map(item => <li key={item}>{item}</li>)}</ul></div></div>;
  if (kind === 'live-translate') return <div className="demo-card"><p className="eyebrow">INTERACTIVE SAMPLE</p><h2>A phrase for the road</h2><label className="range-label">Translate to<select value={language} onChange={event => setLanguage(event.target.value as keyof typeof translations)}>{Object.keys(translations).map(item => <option key={item}>{item}</option>)}</select></label><div className="demo-pair"><div className="demo-output"><h3>Original</h3><p>What’s the quickest way to the train station?</p></div><div className="demo-output" aria-live="polite"><h3>{language}</h3><p lang={translationLanguages[language]}>{translations[language]}</p></div></div></div>;
  return <div className="demo-card"><p className="eyebrow">INTERACTIVE SAMPLE</p><h2>One draft, three tones</h2><div className="options">{(Object.keys(rewrites) as (keyof typeof rewrites)[]).map(item => <button className="option" aria-pressed={tone === item} key={item} onClick={() => setTone(item)}>{item}</button>)}</div><div className="demo-pair"><div className="demo-output"><h3>Original draft</h3><p>Would it be possible to move our review tomorrow to 3? I’m still working on the mockups and could use another hour or two.</p></div><div className="demo-output" aria-live="polite"><h3>{tone} rewrite</h3><p>{rewrites[tone]}</p></div></div></div>;
}

export function ZoomDemo() {
  const [zoom,setZoom] = useState(1);
  return <div className="demo-card"><p className="eyebrow">SIMULATED LENS VIEW</p><h2>Frame the distant peak</h2><div className="zoom-image"><img src="/assets/night.webp" alt="A distant alpine peak beneath the aurora" style={{transform:`scale(${zoom})`}}/></div><div className="options">{[1,2,5].map(amount => <button className="option" key={amount} aria-pressed={amount === zoom} onClick={() => setZoom(amount)}>{amount}×</button>)}</div></div>;
}
