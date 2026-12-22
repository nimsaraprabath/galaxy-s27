'use client';

import { useEffect, useRef, useState } from 'react';
import { models, stories, pageName, ultra, vision } from '../catalog';
import { Action, Icon } from './ui';

const suggestions = ['Which Galaxy has the largest battery?', 'Which model is the lightest?', 'Tell me about Vision', 'How does Photo Assist work?'];

type Answer = {text:string; links:string[]};

function answerQuestion(question: string): Answer {
  const query = question.toLowerCase();
  const specific = [...models].sort((a,b) => b.name.length-a.name.length).find(model => query.includes(model.name.toLowerCase()) || query.includes(model.slug.replaceAll('-', ' ')) || (model.slug !== 'galaxy-s27' && query.includes(model.slug.split('-').at(-1)!)));
  const number = (value:string) => Number.parseFloat(value.replaceAll(',',''));
  if (specific) return {text: specific.name + ' is a ' + specific.finish + ' concept with a ' + specific.display + ' display, ' + specific.camera + ', ' + specific.zoom + ' and a ' + specific.battery + ' battery. It starts at $' + specific.price.toLocaleString('en-US') + ' USD in the concept catalog.',links:[specific.slug,'compare','studio']};
  if (/battery|charge|capacity/.test(query)) {
    const best = [...models].sort((a,b) => number(b.battery)-number(a.battery))[0];
    return {text:best.name + ' has the largest proposed battery at ' + best.battery + '. Explore how capacity affects estimated usage in the battery lab.',links:[best.slug,'battery','compare']};
  }
  if (/light|thin|weight|carry|compact/.test(query)) {
    const best = [...models].sort((a,b) => number(a.weight)-number(b.weight))[0];
    return {text:best.name + ' is the lightest concept at ' + best.weight + ', with a ' + best.depth + ' profile. The Galaxy S27 offers the smallest display in the lineup.',links:[best.slug,'galaxy-s27','find-your-galaxy']};
  }
  if (/price|cheap|budget|cost|afford/.test(query)) {
    const best = [...models].sort((a,b) => a.price-b.price)[0];
    return {text:best.name + ' has the lowest concept starting price at $' + best.price + ' USD. The lineup explorer can filter devices to your budget.',links:[best.slug,'series','find-your-galaxy']};
  }
  if (/camera|zoom|photo|lens/.test(query) && !query.includes('photo assist')) return {text:'Galaxy S27 Ultra and Vision both feature a proposed 200 MP main camera and 5× optical zoom. Vision adds a two-stage Capture Key. The camera planner explores different shooting scenarios.',links:['galaxy-s27-ultra','galaxy-s27-vision','camera']};
  const feature = Object.entries(stories).find(([slug]) => query.includes(slug.replaceAll('-',' ')));
  if(feature) return {text:feature[1][2],links:[feature[0],...feature[1][5].slice(0,2)]};
  if (/compare|recommend|which|best|find/.test(query)) return {text:'Start with Galaxy Finder to rank the six concepts for camera controls, screen space, portability or battery capacity. Then compare two models side by side.',links:['find-your-galaxy','compare','series']};
  return {text:'I can answer questions from the Galaxy concept catalog about devices, battery, cameras, prices, software and design. Try one of the suggested questions.',links:['directory','find-your-galaxy']};
}

export function GalaxyAssistant() {
  const [question,setQuestion]=useState('');
  const [history,setHistory]=useState<{question:string; answer:Answer}[]>([]);
  function ask(value:string) {
    const clean=value.trim();
    if(!clean)return;
    setHistory(current=>[...current,{question:clean,answer:answerQuestion(clean)}].slice(-8));
    setQuestion('');
  }
  return <section id="assistant" className="lab-panel" aria-labelledby="assistant-title">
    <div className="lab-heading"><span className="lab-icon"><Icon name="sparkle" size={25}/></span><div><h2 id="assistant-title">Galaxy Assistant</h2><p>Ask questions about the concept catalog. Uses local, rule-based answers.</p></div></div>
    <div className="lab-suggestions">{suggestions.map(text=><button key={text} className="option" type="button" onClick={()=>ask(text)}>{text}</button>)}</div>
    <div className="assistant-history" aria-live="polite">{history.length ? history.map((entry,index)=><div className="assistant-exchange" key={index}><p className="assistant-question">{entry.question}</p><div className="assistant-answer"><p>{entry.answer.text}</p><div className="action-row">{entry.answer.links.map(link=><Action key={link} to={link}>{pageName(link)}</Action>)}</div></div></div>) : <p className="assistant-empty">Choose a suggestion or ask your own question.</p>}</div>
    <form className="assistant-form" onSubmit={event=>{event.preventDefault();ask(question);}}><label className="sr-only" htmlFor="assistant-query">Ask Galaxy Assistant</label><input id="assistant-query" value={question} maxLength={200} onChange={event=>setQuestion(event.target.value)} placeholder="Ask about a Galaxy device or feature"/><button type="submit" className="button primary" disabled={!question.trim()}>Ask</button></form>
    {history.length>0 && <button className="lab-clear" type="button" onClick={()=>setHistory([])}>Clear conversation</button>}
  </section>;
}

const storageItems = [
  {key:'photos',label:'Photos',unit:'photos',max:20000,step:250,gb:0.005},
  {key:'video',label:'4K video',unit:'minutes',max:600,step:10,gb:0.35},
  {key:'apps',label:'Apps & games',unit:'GB',max:200,step:5,gb:1},
  {key:'files',label:'Offline music & files',unit:'GB',max:200,step:5,gb:1},
] as const;
type StorageKey=typeof storageItems[number]['key'];
export function StoragePlanner() {
  const [usage,setUsage]=useState<Record<StorageKey,number>>({photos:2000,video:60,apps:40,files:20});
  const [capacity,setCapacity]=useState(256);
  const used=25+storageItems.reduce((sum,item)=>sum+usage[item.key]*item.gb,0);
  const free=capacity-used;
  return <section id="storage" className="lab-panel" aria-labelledby="storage-title">
    <div className="lab-heading"><span className="lab-icon"><Icon name="chip" size={25}/></span><div><h2 id="storage-title">Storage planner</h2><p>Estimate your space before choosing a configuration.</p></div></div>
    <div className="lab-columns"><div className="lab-controls"><label>Storage capacity<select value={capacity} onChange={event=>setCapacity(Number(event.target.value))}>{[256,512,1024].map(size=><option key={size} value={size}>{size===1024?'1 TB':size+' GB'}</option>)}</select></label>{storageItems.map(item=><label key={item.key}>{item.label}<strong>{usage[item.key].toLocaleString()} {item.unit}</strong><input type="range" min="0" max={item.max} step={item.step} value={usage[item.key]} onChange={event=>setUsage(current=>({...current,[item.key]:Number(event.target.value)}))}/></label>)}</div>
      <div className="storage-result"><div className="storage-number"><strong>{Math.abs(free).toFixed(1)} GB</strong><span>{free<0?'over capacity':'estimated free'}</span></div><div className="storage-bar" aria-label={used.toFixed(1)+' GB estimated used'}><span style={{width:Math.min(100,used/capacity*100)+'%',background:free<0?'#e78d8d':undefined}}/></div><dl><div><dt>System reserve</dt><dd>25 GB</dd></div>{storageItems.map(item=><div key={item.key}><dt>{item.label}</dt><dd>{(usage[item.key]*item.gb).toFixed(1)} GB</dd></div>)}<div><dt>Total estimated use</dt><dd>{used.toFixed(1)} GB</dd></div></dl><Action to="studio" primary>Configure your Galaxy</Action></div>
    </div><p className="lab-caption">Estimates use 5 MB per photo and 350 MB per minute of 4K video. Actual file sizes and system space vary.</p>
  </section>;
}

const imageSamples=[{name:'Aurora',image:'night'},{name:'Titanium',image:ultra.image},{name:'Optics',image:vision.image}];
const presets=[{name:'Original',brightness:100,contrast:100,saturation:100},{name:'Night film',brightness:88,contrast:122,saturation:78},{name:'Vivid',brightness:108,contrast:112,saturation:150},{name:'Monochrome',brightness:100,contrast:125,saturation:0}];
export function PhotoStudio() {
  const [sample,setSample]=useState(imageSamples[0]);
  const [settings,setSettings]=useState(presets[0]);
  const [original,setOriginal]=useState(false);
  const [upload,setUpload]=useState('');
  const [status,setStatus]=useState('');
  const [ready,setReady]=useState(false);
  const image=useRef<HTMLImageElement>(null);
  useEffect(()=>()=>{if(upload)URL.revokeObjectURL(upload);},[upload]);
  const filter='brightness('+settings.brightness+'%) contrast('+settings.contrast+'%) saturate('+settings.saturation+'%)';
  function download() {
    if(!image.current?.naturalWidth)return;
    const canvas=document.createElement('canvas');
    canvas.width=image.current.naturalWidth;canvas.height=image.current.naturalHeight;
    const context=canvas.getContext('2d');
    if(!context)return;
    context.filter=filter;context.drawImage(image.current,0,0);
    canvas.toBlob(blob=>{
      if(!blob){setStatus('Could not export the image.');return;}
      const url=URL.createObjectURL(blob);
      const anchor=document.createElement('a');anchor.href=url;anchor.download='galaxy-photo-edit.png';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setStatus('Export created.');
    },'image/png');
  }
  return <section id="photo-studio" className="lab-panel" aria-labelledby="photo-studio-title">
    <div className="lab-heading"><span className="lab-icon"><Icon name="camera" size={25}/></span><div><h2 id="photo-studio-title">Photo studio</h2><p>Experiment with color and light using a concept image or your own local photo.</p></div></div>
    <div className="lab-columns photo-lab-columns"><div><div className="photo-lab-preview"><img ref={image} src={upload||'/assets/'+sample.image+'.webp'} alt="Photo editing preview" style={{filter:original?'none':filter}} onLoad={()=>setReady(true)} onError={()=>{setReady(false);setStatus('This image could not be opened. Try a different file.');}}/></div><div className="lab-suggestions">{imageSamples.map(item=><button type="button" className="option" key={item.image} aria-pressed={!upload&&sample===item} onClick={()=>{if (upload || sample !== item) {setReady(false);setUpload('');setSample(item);setStatus('');}}}>{item.name}</button>)}<label className="option photo-upload">Upload photo<input type="file" accept="image/*" onChange={event=>{const file=event.target.files?.[0];if(file){if(!file.type.startsWith('image/')||file.size>20*1024*1024){setStatus('Choose an image under 20 MB.');return;}setReady(false);setUpload(URL.createObjectURL(file));setStatus('');}event.target.value='';}}/></label></div></div>
      <div className="lab-controls"><div className="lab-suggestions">{presets.map(preset=><button key={preset.name} className="option" type="button" aria-pressed={settings===preset} onClick={()=>setSettings(preset)}>{preset.name}</button>)}</div>{(['brightness','contrast','saturation'] as const).map(key=><label key={key}>{key[0].toUpperCase()+key.slice(1)}<strong>{settings[key]}%</strong><input type="range" min={key==='saturation'?0:50} max="180" value={settings[key]} onChange={event=>setSettings(current=>({...current,[key]:Number(event.target.value)}))}/></label>)}<button className="option" type="button" aria-pressed={original} onClick={()=>setOriginal(!original)}>{original?'Show edited photo':'View original'}</button><button className="button primary" type="button" disabled={!ready} onClick={download}>Download edited image</button><p role="status">{status}</p></div>
    </div>
  </section>;
}

export function NotesAssistant() {
  const [notes,setNotes]=useState('');
  const [result,setResult]=useState<string[]>([]);
  const [copied,setCopied]=useState('');
  function summarize() {
    const sentences=notes.split(/\n+|(?<=[.!?])\s+/).map(item=>item.trim()).filter(Boolean);
    const keywords=/\b(need|must|due|todo|action|finish|send|review|prepare|submit|complete|deadline|remember|meeting|next)\b/i;
    const prioritized=sentences.filter(item=>keywords.test(item));
    setResult([...new Set([...prioritized,...sentences])].slice(0,5));
    setCopied('');
  }
  return <section id="notes" className="lab-panel" aria-labelledby="notes-title">
    <div className="lab-heading"><span className="lab-icon"><Icon name="notes" size={25}/></span><div><h2 id="notes-title">Notes assistant</h2><p>Extract up to five important lines from your notes using local keyword matching.</p></div></div>
    <div className="lab-columns"><div className="lab-controls"><label htmlFor="lab-notes">Your notes</label><textarea id="lab-notes" maxLength={8000} rows={8} value={notes} onChange={event=>{setNotes(event.target.value);setResult([]);setCopied('');}} placeholder="Paste meeting notes, homework reminders or a project plan…"/><div className="action-row"><button className="button primary" type="button" disabled={!notes.trim()} onClick={summarize}>Extract key points</button><button className="option" type="button" onClick={()=>{setNotes('');setResult([]);setCopied('');}}>Clear</button></div></div><div className="notes-output" aria-live="polite"><h3>Key points</h3>{result.length?<><ul>{result.map(line=><li key={line}>{line}</li>)}</ul><button className="option" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(result.map(line=>'• '+line).join('\n'));setCopied('Copied.');}catch{setCopied('Select and copy the key points.');}}}>Copy key points</button><p role="status">{copied}</p></>:<p>Extract key points to see them here.</p>}</div></div>
  </section>;
}

export function GalaxyLabs() {
  return <div className="shell galaxy-labs">
    <nav className="lab-jump" aria-label="Lab tools"><a href="#assistant">Galaxy Assistant</a><a href="#storage">Storage planner</a><a href="#photo-studio">Photo studio</a><a href="#notes">Notes assistant</a></nav>
    <GalaxyAssistant/><StoragePlanner/><PhotoStudio/><NotesAssistant/>
  </div>;
}
