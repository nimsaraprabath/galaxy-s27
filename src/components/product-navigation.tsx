'use client';

import { useEffect, useState } from 'react';
import { models, comparisonPath } from '../catalog';
import { readPages, saveLocal, workspaceKeys } from '../workspace-storage';
import { Action, Icon } from './ui';

const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
type Model=typeof models[number];
type Section=readonly [string,string];

export function ProductNavigation({slug,items}:{slug:string;items:readonly Section[]}) {
  const model=models.find(item=>item.slug===slug)!;
  const [active,setActive]=useState('');
  const [saved,setSaved]=useState(false);
  const [status,setStatus]=useState('');

  useEffect(()=>{
    const refresh=()=>setSaved(readPages(workspaceKeys.favorites).includes(slug));
    refresh();
    function updateActive(){
      const sections=items.map(([id])=>document.getElementById(id)).filter((item):item is HTMLElement=>Boolean(item));
      const visible=sections.filter(section=>section.getBoundingClientRect().top<=170);
      setActive(visible.at(-1)?.id??'');
    }
    updateActive();
    window.addEventListener('scroll',updateActive,{passive:true});
    window.addEventListener('resize',updateActive);
    window.addEventListener('galaxy-workspace-change',refresh);
    window.addEventListener('storage',refresh);
    return ()=>{window.removeEventListener('scroll',updateActive);window.removeEventListener('resize',updateActive);window.removeEventListener('galaxy-workspace-change',refresh);window.removeEventListener('storage',refresh);};
  },[slug,items]);

  function save(){
    const favorites=readPages(workspaceKeys.favorites);
    const next=favorites.includes(slug)?favorites.filter(item=>item!==slug):[slug,...favorites];
    setStatus(saveLocal(workspaceKeys.favorites,next)?next.includes(slug)?'Saved to My Galaxy.':'Removed from My Galaxy.':'Browser storage unavailable.');
  }
  return <div className="product-nav"><div className="shell product-nav-inner">
    <div className="product-nav-title"><strong>{model.name}</strong><span>From {money.format(model.price)} USD</span></div>
    <nav aria-label="Product sections">{items.map(([id,label])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{label}</a>)}</nav>
    <div className="product-nav-actions"><button className="icon-button bookmark-action" type="button" aria-pressed={saved} aria-label={saved?'Remove from My Galaxy':'Save to My Galaxy'} title={saved?'Remove from My Galaxy':'Save to My Galaxy'} onClick={save}><Icon name="bookmark" size={19}/></button><Action to={'/studio/?model='+slug} primary>Configure</Action></div>
    <span className="sr-only" role="status">{status}</span>
  </div></div>;
}

const number=(value:string)=>Number.parseFloat(value.replaceAll(',',''));
const metricOptions=[
  {key:'display',label:'Display',unit:'in',format:(m:Model)=>m.display,value:(m:Model)=>number(m.display),icon:'phone',description:'Screen diagonal in inches'},
  {key:'battery',label:'Battery',unit:'mAh',format:(m:Model)=>m.battery,value:(m:Model)=>number(m.battery),icon:'battery',description:'Proposed battery capacity'},
  {key:'weight',label:'Weight',unit:'g',format:(m:Model)=>m.weight,value:(m:Model)=>number(m.weight),icon:'sliders',description:'Concept device weight'},
  {key:'price',label:'Starting price',unit:'USD',format:(m:Model)=>money.format(m.price)+' USD',value:(m:Model)=>m.price,icon:'check',description:'Illustrative concept starting price'},
] as const;

export function ProductInsights({slug}:{slug:string}) {
  const model=models.find(item=>item.slug===slug)!;
  const [metric,setMetric]=useState<typeof metricOptions[number]>(metricOptions[1]);
  const max=Math.max(...models.map(item=>metric.value(item)));
  const smallerIsBetter=metric.key==='weight'||metric.key==='price';
  const direction=smallerIsBetter?1:-1;
  const ordered=[...models].sort((a,b)=>direction*(metric.value(a)-metric.value(b)));
  const rank=1+ordered.filter(item=>direction*(metric.value(item)-metric.value(model))<0).length;
  const other=ordered.find(item=>item.slug!==slug)!;
  return <section className="shell product-insights interior-anchor" id="product-insights" aria-labelledby="product-insights-title">
    <header className="product-insights-heading"><div><p className="eyebrow">The engineering</p><h2 id="product-insights-title">Every detail, in perspective.</h2><p>See where {model.name} sits in the six-device concept lineup.</p></div><Action to={'/compare/?model='+slug}>Full specifications comparison</Action></header>
    <div className="product-insights-grid">
      <div className="product-insights-highlight"><div className="product-insights-icon"><Icon name={metric.icon} size={30}/></div><p className="eyebrow">{model.name}</p><strong>{metric.format(model)}</strong><h3>{metric.label}</h3><p>{metric.description} · {rank} of {models.length} in {smallerIsBetter?'ascending':'descending'} order.</p><div className="action-row"><Action to={comparisonPath(slug,other.slug)}>Compare with {other.name}</Action></div></div>
      <div className="product-insights-chart"><div className="product-metric-tabs" role="group" aria-label="Comparison metric">{metricOptions.map(option=><button type="button" className="option" key={option.key} aria-pressed={metric.key===option.key} onClick={()=>setMetric(option)}>{option.label}</button>)}</div>
        <div className="product-bars" aria-live="polite">{models.map(item=><div className={'product-bar-row'+(item.slug===slug?' is-current':'')} key={item.slug}><span>{item.name}</span><div className="product-bar-track"><span style={{width:(metric.value(item)/max*100)+'%'}}/></div><strong>{metric.format(item)}</strong></div>)}</div>
        <p className="product-chart-caption">Concept specifications. Each bar is measured against the largest listed value.</p>
      </div>
    </div>
  </section>;
}
