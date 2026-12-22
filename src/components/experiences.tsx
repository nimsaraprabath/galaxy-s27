'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { comparisonPath, edge, finishes, heritage, models, ultra, vision } from '../catalog';
import { Action, Art, Icon } from './ui';

const specs = [ ['Starting price (USD)','price'], ['Display','display'], ['Thickness','depth'], ['Weight','weight'], ['Main camera','camera'], ['Telephoto','zoom'], ['Chip','chip'], ['Battery','battery'], ['Storage','storage'], ['S Pen','pen'] ] as const;
type SpecKey = typeof specs[number][1];

function specValue(model: typeof models[number], key: SpecKey) {
  if (key === 'price') return money.format(model.price);
  return key === 'storage' ? model.storage.join(' / ') : model[key];
}

const comparisonPairs = [
  {label:'Compact vs. larger screen', first:'galaxy-s27', second:'galaxy-s27-plus'},
  {label:'Thin vs. full-featured', first:'galaxy-s27-edge', second:'galaxy-s27-ultra'},
  {label:'Camera-first vs. foldable', first:vision.slug, second:heritage.slug},
] as const;

export function Compare() {
  const [first,setFirst] = useState(2);
  const [second,setSecond] = useState(3);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const [origin, setOrigin] = useState('');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const firstIndex = models.findIndex(model => model.slug === params.get('model'));
    const secondIndex = models.findIndex(model => model.slug === params.get('against'));
    setOrigin(window.location.origin);
    if (firstIndex !== -1) setFirst(firstIndex);
    if (secondIndex !== -1) setSecond(secondIndex);
    else if (firstIndex === 3) setSecond(2);
  }, []);
  const selected = [models[first],models[second]];
  const shareUrl = origin + comparisonPath(selected[0].slug, selected[1].slug);
  const priceDifference = Math.abs(selected[0].price - selected[1].price);
  const visibleSpecs = differencesOnly ? specs.filter(([,key]) => specValue(selected[0],key) !== specValue(selected[1],key)) : specs;

  async function copyComparison() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareStatus('Comparison link copied.');
    } catch {
      setShareStatus('Copy the link from the field.');
    }
  }

  return <section className="shell" aria-label="Device comparison">
    <div className="compare-options">
      <div className="options" role="group" aria-label="Suggested device pairs">
        {comparisonPairs.map(pair => <button type="button" className="option" key={pair.label}
          aria-pressed={selected[0].slug === pair.first && selected[1].slug === pair.second}
          onClick={() => {setFirst(models.findIndex(model => model.slug === pair.first)); setSecond(models.findIndex(model => model.slug === pair.second));}}>
          {pair.label}
        </button>)}
      </div>
      <div className="compare-view-options">
        <button className="option" type="button" onClick={() => {setFirst(second);setSecond(first);}}>Swap devices</button>
        <label><input type="checkbox" checked={differencesOnly} onChange={event => setDifferencesOnly(event.target.checked)}/> Show differences only</label>
        <button className="option" type="button" onClick={() => {setShareOpen(!shareOpen);setShareStatus('');}}
          aria-expanded={shareOpen} aria-controls="comparison-share">Share this comparison</button>
      </div>
    </div>
    <div id="comparison-share" hidden={!shareOpen}>
      <div className="comparison-share">
        <label>Comparison link<input type="url" readOnly value={shareUrl} onFocus={event => event.currentTarget.select()}/></label>
        <button type="button" className="button secondary" onClick={copyComparison}>Copy link</button>
        <p role="status">{shareStatus}</p>
      </div>
    </div>
    <div className="compare-summary" aria-live="polite"><strong>{selected[0].name} vs {selected[1].name}</strong><p>{priceDifference ? money.format(priceDifference) + " difference in concept starting prices" : "Same concept starting price"}</p></div>
    <div className="comparison">
    <div className="compare-pickers">{selected.map((model,index) => <div key={index}><label htmlFor={`compare-${index}`}>Device {index + 1}</label><select id={`compare-${index}`} value={index === 0 ? first : second} onChange={event => (index === 0 ? setFirst : setSecond)(Number(event.target.value))}>{models.map((item,itemIndex) => <option key={item.slug} value={itemIndex}>{item.name}</option>)}</select><Art name={model.image} alt={`${model.name} concept render`}/><div className="action-row"><Action to={model.slug}>View details</Action><Action to={`/studio/?model=${model.slug}`}>Configure</Action></div></div>)}</div>
    <table><caption className="sr-only">Proposed Galaxy specifications</caption><thead><tr><th scope="col">Feature</th>{selected.map((item,index) => <th key={index} scope="col">{item.name}</th>)}</tr></thead>
      <tbody>{visibleSpecs.map(([label,key]) => <tr key={key}><th scope="row">{label}</th>{selected.map((model,index) => <td key={index}>{specValue(model,key)}</td>)}</tr>)}</tbody>
    </table>
    {!visibleSpecs.length && <p className="compare-empty" role="status">These selections have the same listed specifications.</p>}
    </div>
  </section>;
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
  const [shareOpen,setShareOpen] = useState(false);
  const [shareOrigin,setShareOrigin] = useState('');
  const [shareStatus,setShareStatus] = useState('');

  useEffect(() => {
    let existing: Build | null = null;
    try { existing = JSON.parse(localStorage.getItem(savedKey) ?? 'null'); } catch { /* Storage can be unavailable. */ }
    const savedModel = models.find(item => item.slug === existing?.model);
    const savedFinish = savedModel && finishesFor(savedModel).find(item => item.name === existing?.finish);
    const savedStorage = existing?.storage;
    if (existing && savedModel && savedFinish && savedStorage && savedModel.storage.includes(savedStorage)) setSaved(existing);
    setShareOrigin(window.location.origin);
    const params = new URLSearchParams(window.location.search);
    const requested = models.find(item => item.slug === params.get('model'));
    if (requested) {
      setModel(requested);
      const requestedStorage = params.get('storage');
      const requestedFinish = finishesFor(requested).find(item => item.name === params.get('finish'));
      setStorage(requestedStorage && requested.storage.includes(requestedStorage) ? requestedStorage : requested.storage[0]);
      setFinish(requestedFinish ?? finishesFor(requested).find(item => item.name === requested.finish) ?? finishesFor(requested)[0]);
    } else if (savedModel && savedFinish && savedStorage && savedModel.storage.includes(savedStorage)) {
      setModel(savedModel);
      setFinish(savedFinish);
      setStorage(savedStorage);
    }
  },[]);

  const storageCost = storage === model.storage[0] ? 0 : storage === '1 TB' ? 260 : 120;
  const price = model.price + storageCost;
  const selection: Build = {model:model.slug,finish:finish.name,storage};
  const shareUrl = shareOrigin + '/studio/?' + new URLSearchParams(selection);
  const tone = finish.name === model.finish ? 'original' : finish.name.toLowerCase().split(' ').at(-1);

  function changeModel(item: typeof model) {
    setModel(item);
    if (!item.storage.includes(storage)) setStorage(item.storage[0]);
    setFinish(finishes.find(option => option.name === item.finish) ?? finishes[0]);
    setStatus('');
  }

  async function copyBuildLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareStatus('Configuration link copied.');
    } catch { setShareStatus('Select and copy the link from the field.'); }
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
    <Art name={model.image} alt={`${model.name}, ${finish.name} finish preview`} eager/><div><p className="eyebrow">Your Galaxy configuration</p><h2>{model.name}</h2><p>{finish.name} · {storage}</p><p className="studio-preview-price">{money.format(price)} USD</p></div></div>
    <section className="studio-controls" aria-label="Configuration options">
      <fieldset><legend>Choose your Galaxy</legend><div className="studio-model-options">{models.map(item => <button className="option" aria-pressed={item.slug === model.slug} key={item.slug} onClick={() => changeModel(item)}><Art name={item.image} alt=""/><span><strong>{item.name}</strong><small>From {money.format(item.price)}</small></span></button>)}</div></fieldset>
      <fieldset><legend>Finish <span>{finish.name}</span></legend><div className="swatches">{finishesFor(model).map(item => <button className="swatch" key={item.name} style={{'--swatch':item.color} as CSSProperties} aria-label={item.name} title={item.name} aria-pressed={item.name === finish.name} onClick={() => {setFinish(item);setStatus('');}}/>)}</div></fieldset>
      <fieldset><legend>Storage</legend><div className="studio-storage-options">{model.storage.map(item => <button className="option" key={item} aria-pressed={item === storage} onClick={() => {setStorage(item);setStatus('');}}><strong>{item}</strong><small>{item===model.storage[0]?'Included':'+'+money.format(item==='1 TB'?260:120)}</small></button>)}</div></fieldset>
      <dl className="studio-price-breakdown"><div><dt>{model.name}</dt><dd>{money.format(model.price)}</dd></div><div><dt>{storage} storage</dt><dd>{storageCost?money.format(storageCost):'Included'}</dd></div><div><dt>Finish · {finish.name}</dt><dd>Included</dd></div></dl>
      <div className="studio-cost"><div><small>Illustrative price · USD</small><strong>{money.format(price)}</strong></div><div className="action-row"><button className="button primary" onClick={saveBuild}>Save build</button><button className="button secondary" onClick={downloadBuild}>Download</button><button type="button" className="button secondary" aria-expanded={shareOpen} aria-controls="studio-share" onClick={()=>{setShareOpen(!shareOpen);setShareStatus('');}}>Share build</button></div></div>
      <div className="studio-share" id="studio-share" hidden={!shareOpen}><label>Configuration link<input type="url" readOnly value={shareUrl} onFocus={event=>event.currentTarget.select()}/></label><button type="button" className="option" onClick={copyBuildLink}>Copy link</button><p role="status">{shareStatus}</p></div>
      {saved && <button className="text-button" onClick={clearBuild}>Clear saved build</button>}
      <p className="feedback" role="status">{status}</p>
    </section>
  </div>;
}

const gallery = [
  ...models.map(model => ({image:model.image, title:model.name, alt:`${model.name} in ${model.finish}`, device:true})),
  {image:'vision-blue-hour',title:'Blue-hour study',alt:'Generated blue-hour scene with warm shop windows and a streetlamp reflected in wet stone',device:false},
  {image:'night',title:'Aurora study',alt:'Violet aurora reflecting over an alpine lake',device:false},
  {image:'ai',title:'Galaxy AI',alt:'Twisting glass bands lit in bright violet against a black background',device:false},
];

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index,setIndex] = useState(0);
  const item = gallery[index];
  function change(offset: number) { setIndex(current => (current + gallery.length + offset) % gallery.length); }

  return <div className="shell"><div className="gallery-grid">{gallery.map((entry,entryIndex) => <button className={entry.device ? 'gallery-tile device-gallery-tile' : 'gallery-tile'} key={entry.image} onClick={() => {setIndex(entryIndex); dialog.current?.showModal();}}><Art name={entry.image} alt={entry.alt}/><span>{entry.title}</span></button>)}</div>
    <dialog className="gallery-dialog" aria-labelledby="gallery-title" ref={dialog} onClick={event => {if (event.target === event.currentTarget) dialog.current?.close();}} onKeyDown={event => {if(event.key === 'ArrowLeft') change(-1); if(event.key === 'ArrowRight') change(1);}}><div className="dialog-inner"><div className="dialog-top"><h2 id="gallery-title">{item.title}</h2><button className="icon-button" aria-label="Close image" onClick={() => dialog.current?.close()}><Icon name="close"/></button></div><Art name={item.image} alt={item.alt}/><div className="dialog-top gallery-controls"><button className="button secondary" onClick={() => change(-1)}>Previous</button><span aria-live="polite">{index + 1} / {gallery.length}</span><button className="button secondary" onClick={() => change(1)}>Next</button></div></div></dialog>
  </div>;
}

const chapters = [
  [ultra.name,ultra.image,'Violet titanium, 200 MP imaging and an integrated S Pen.','galaxy-s27-ultra'],
  [edge.name,edge.image,'A full-size display in a 5.8 mm concept frame.','galaxy-s27-edge'],
  [vision.name,vision.image,'A textured Capture Key brings two-stage focus and capture to the S27 family.',vision.slug],
  [heritage.name,heritage.image,'A book-fold concept with a cover display, inner canvas and separate rear Glance screen.',heritage.slug],
  ['A camera after dark','night','A Nightography study in light, depth and color.','nightography'],
  ['One UI Web OS',ultra.image,'Try the live One UI simulator, including the lock screen, apps and Quick Panel.','/one-ui/#simulator'],
] as const;

const chapterDuration = 8;

export function Launch() {
  const [playback,setPlayback] = useState({index:0,elapsed:0,playing:false});
  const [fullscreen,setFullscreen] = useState(false);
  const [status,setStatus] = useState('');
  const player = useRef<HTMLElement>(null);
  const {index,elapsed,playing} = playback;
  const [title,image,description,page] = chapters[index];
  const deviceChapter = models.some(model => model.image === image);

  useEffect(()=>{
    if(!playing)return;
    const timer=window.setInterval(()=>{
      setPlayback(current=>{
        if(current.elapsed<chapterDuration-1)return {...current,elapsed:current.elapsed+1};
        if(current.index<chapters.length-1)return {index:current.index+1,elapsed:0,playing:true};
        return {...current,elapsed:chapterDuration,playing:false};
      });
    },1000);
    return ()=>window.clearInterval(timer);
  },[playing]);

  useEffect(()=>{
    const syncFullscreen=()=>setFullscreen(document.fullscreenElement===player.current);
    document.addEventListener('fullscreenchange',syncFullscreen);
    return ()=>document.removeEventListener('fullscreenchange',syncFullscreen);
  },[]);

  function jump(next:number){
    setPlayback(current=>({...current,index:Math.max(0,Math.min(chapters.length-1,next)),elapsed:0}));
  }

  function togglePlay(){
    setPlayback(current=>current.playing?{...current,playing:false}:current.elapsed===chapterDuration?{index:0,elapsed:0,playing:true}:{...current,playing:true});
  }

  async function toggleFullscreen(){
    try {
      if(document.fullscreenElement===player.current)await document.exitFullscreen();
      else if(player.current?.requestFullscreen)await player.current.requestFullscreen();
      else setStatus('Fullscreen is unavailable in this browser.');
    }catch{setStatus('Fullscreen is unavailable in this browser.');}
  }

  return <section className="shell" aria-label="Launch chapters">
    <section className="keynote-player" ref={player} aria-label="Galaxy keynote player" tabIndex={0} onKeyDown={event=>{
      if(event.key==='ArrowRight'){event.preventDefault();jump(index+1);}
      if(event.key==='ArrowLeft'){event.preventDefault();jump(index-1);}
      if(event.key===' '&&event.target===event.currentTarget){event.preventDefault();togglePlay();}
    }}>
      <p className="sr-only" role="status">Chapter {index+1} of {chapters.length}. {title}</p>
      <div className={deviceChapter ? 'launch-stage launch-device-stage' : 'launch-stage'} key={title}>
        <Art name={image} alt="" eager/>
        <p className="keynote-chapter-label"><Icon name="play" size={15}/> Galaxy keynote · Chapter {index+1}</p>
        <div className="launch-copy"><h2>{title}</h2><p>{description}</p><Action to={page} primary>Explore chapter</Action></div>
      </div>
      <div className="keynote-controls">
        <div className="keynote-transport">
          <button className="icon-button" type="button" title="Previous chapter" aria-label="Previous chapter" disabled={index===0} onClick={()=>jump(index-1)}><Icon name="previous" size={19}/></button>
          <button className="icon-button" type="button" title={playing?'Pause keynote':'Play keynote'} aria-label={playing?'Pause keynote':'Play keynote'} onClick={togglePlay}><Icon name={playing?'pause':'play'} size={20}/></button>
          <button className="icon-button" type="button" title="Next chapter" aria-label="Next chapter" disabled={index===chapters.length-1} onClick={()=>jump(index+1)}><Icon name="next" size={19}/></button>
        </div>
        <div className="keynote-progress"><label htmlFor="keynote-progress"><span>Chapter {index+1} of {chapters.length}</span><span>{playing?'Playing':elapsed===chapterDuration?'Complete':'Paused'} · {elapsed}s / {chapterDuration}s</span></label><progress id="keynote-progress" value={index*chapterDuration+elapsed} max={chapters.length*chapterDuration}/></div>
        <button className="button secondary" type="button" onClick={toggleFullscreen}><Icon name="expand" size={17}/>{fullscreen?'Exit fullscreen':'Fullscreen'}</button>
      </div>
    </section>
    <ol className="launch-options keynote-options" aria-label="Jump to a chapter">
      {chapters.map(([name,thumbnail],itemIndex)=><li key={name}><button type="button" aria-pressed={index===itemIndex} onClick={()=>jump(itemIndex)}><Art name={thumbnail} alt="" className={models.some(model => model.image === thumbnail) ? 'device-chapter-thumb' : undefined}/><span>{name}</span></button></li>)}
    </ol>
    <p className="keynote-status" role="status">{status}</p>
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
