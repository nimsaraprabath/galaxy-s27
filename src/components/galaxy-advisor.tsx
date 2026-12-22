'use client';

import { useState } from 'react';
import { comparisonPath, models } from '../catalog';
import { Action, Art, Icon } from './ui';

const criteria=[
  {key:'camera',label:'Camera & video',description:'Resolution and optical reach'},
  {key:'battery',label:'Battery',description:'Proposed charge capacity'},
  {key:'display',label:'Display space',description:'Screen diagonal'},
  {key:'portability',label:'Portability',description:'Weight and thickness'},
  {key:'value',label:'Price',description:'Lower concept starting price'},
] as const;

type Criterion=typeof criteria[number]['key'];
type Model=typeof models[number];
const number=(value:string)=>Number.parseFloat(value.replaceAll(',',''));
const priceFormat=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const raw=(model:Model,criterion:Criterion)=>{
  switch(criterion){
    case 'camera':return number(model.camera)+number(model.zoom)*20;
    case 'battery':return number(model.battery);
    case 'display':return number(model.display);
    case 'portability':return -(number(model.weight)+number(model.depth)*8);
    case 'value':return -model.price;
  }
};
function score(model:Model,criterion:Criterion){
  const values=models.map(item=>raw(item,criterion));
  const min=Math.min(...values),max=Math.max(...values);
  return (raw(model,criterion)-min)/(max-min)*100;
}
const profiles=[
  {name:'Balanced',weights:{camera:3,battery:3,display:3,portability:3,value:3}},
  {name:'Creator',weights:{camera:5,battery:4,display:3,portability:1,value:2}},
  {name:'Student',weights:{camera:2,battery:4,display:3,portability:4,value:5}},
  {name:'Power user',weights:{camera:4,battery:5,display:5,portability:1,value:1}},
  {name:'Travel',weights:{camera:4,battery:4,display:2,portability:5,value:3}},
] as const;
const specFor=(m:Model,key:Criterion)=>({camera:m.camera+' · '+m.zoom,battery:m.battery,display:m.display,portability:m.weight+' · '+m.depth,value:priceFormat.format(m.price)+' USD'}[key]);
export function GalaxyAdvisor(){
  const [weights,setWeights]=useState<Record<Criterion,number>>({...profiles[0].weights});
  const [budget,setBudget]=useState(0);
  const [profile,setProfile]=useState('Balanced');
  const total=Object.values(weights).reduce((sum,value)=>sum+value,0);
  const ranked=models.filter(model=>!budget||model.price<=budget).map(model=>({
    model,
    points:total?criteria.reduce((sum,criterion)=>sum+score(model,criterion.key)*weights[criterion.key],0)/total:0,
  })).sort((a,b)=>b.points-a.points||a.model.price-b.model.price);
  const top=ranked[0],runner=ranked[1];
  const important=[...criteria].sort((a,b)=>weights[b.key]-weights[a.key]).slice(0,2);
  return <div className="shell advisor">
    <div className="advisor-layout">
      <aside className="advisor-controls">
        <div className="advisor-control-title"><Icon name="sliders"/><h2>Your priorities</h2></div>
        <div className="advisor-profile-buttons">{profiles.map(item=><button type="button" className="option" key={item.name} aria-pressed={profile===item.name} onClick={()=>{setWeights({...item.weights});setProfile(item.name);}}>{item.name}</button>)}</div>
        <label className="advisor-budget">Maximum starting price<select value={budget} onChange={event=>setBudget(Number(event.target.value))}><option value="0">Any budget</option>{[900,1100,1400,1800].map(value=><option key={value} value={value}>{priceFormat.format(value)}</option>)}</select></label>
        {criteria.map(criterion=><label className="advisor-slider" key={criterion.key}><span><strong>{criterion.label}</strong><small>{criterion.description}</small></span><strong>{weights[criterion.key]}/5</strong><input type="range" min="0" max="5" step="1" aria-label={criterion.label+' importance'} value={weights[criterion.key]} onChange={event=>{setWeights(current=>({...current,[criterion.key]:Number(event.target.value)}));setProfile('Custom');}}/></label>)}
        <button type="button" className="option" onClick={()=>{setWeights({...profiles[0].weights});setBudget(0);setProfile('Balanced');}}>Reset priorities</button>
        <details><summary>How matching works</summary><p>Each criterion is normalized across the concept catalog, then combined according to your chosen importance. Scores are relative to the six fictional devices, and do not represent benchmark measurements.</p></details>
      </aside>
      <div className="advisor-main">
        {!total?<div className="advisor-empty"><h2>Choose a priority</h2><p>Set at least one slider above zero to rank the devices.</p></div>:top&&<><div className="advisor-top"><div className="advisor-top-art"><Art name={top.model.image} alt={top.model.name+' in '+top.model.finish}/></div><div className="advisor-top-copy"><p className="eyebrow">Your leading match</p><span className="advisor-score">{Math.round(top.points)}<small>/100</small></span><h2>{top.model.name}</h2><p>{top.model.line}</p><dl>{important.map(item=><div key={item.key}><dt>{item.label}</dt><dd>{specFor(top.model,item.key)}</dd></div>)}</dl><p className="advisor-price">From {priceFormat.format(top.model.price)} USD</p><div className="action-row"><Action to={top.model.slug} primary>Explore match</Action>{runner&&<Action to={comparisonPath(top.model.slug,runner.model.slug)}>Compare top two</Action>}</div></div></div>
        <section className="advisor-rankings" aria-labelledby="advisor-ranking-title"><div className="workspace-panel-heading"><Icon name="sliders"/><h2 id="advisor-ranking-title">Your ranked lineup</h2></div><p aria-live="polite">{ranked.length} matching concepts · {profile} preferences</p>{ranked.map(({model,points},index)=><article className="advisor-ranked" key={model.slug}><span className="advisor-rank-number">{index+1}</span><Art name={model.image} alt=""/><div><h3>{model.name}</h3><p>{model.display} · {priceFormat.format(model.price)}</p><div className="advisor-match-bar"><span style={{width:points+'%'}}/></div></div><strong>{Math.round(points)}</strong><Action to={model.slug}>Explore</Action></article>)}</section></>}
      </div>
    </div>
  </div>;
}
