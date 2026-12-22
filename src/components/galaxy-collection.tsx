'use client';

import { useEffect, useState } from 'react';
import { comparisonPath, models } from '../catalog';
import { readPages, saveLocal, workspaceKeys } from '../workspace-storage';
import { Action, Art, Icon } from './ui';

const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});

export function GalaxyCollection(){
  const [active,setActive]=useState(3);
  const [saved,setSaved]=useState<string[]>([]);
  const [message,setMessage]=useState('');
  const model=models[active];
  const compareAgainst=models[active===3?2:3];
  useEffect(()=>{
    const refresh=()=>setSaved(readPages(workspaceKeys.favorites));
    refresh();
    window.addEventListener('galaxy-workspace-change',refresh);
    window.addEventListener('storage',refresh);
    return ()=>{window.removeEventListener('galaxy-workspace-change',refresh);window.removeEventListener('storage',refresh);};
  },[]);
  function select(index:number){
    setActive((index+models.length)%models.length);
    setMessage('');
  }
  function bookmark(){
    const current=readPages(workspaceKeys.favorites);
    const next=current.includes(model.slug)?current.filter(slug=>slug!==model.slug):[model.slug,...current];
    if(saveLocal(workspaceKeys.favorites,next))setMessage(next.includes(model.slug)?'Saved to My Galaxy.':'Removed from My Galaxy.');
    else setMessage('Browser storage is unavailable.');
  }
  return <div className="collection">
    <div className="collection-selectors" role="group" aria-label="Choose a device to explore">
      {models.map((item,index)=><button type="button" key={item.slug} aria-pressed={active===index} onClick={()=>select(index)}><div className="collection-thumb"><Art name={item.image} alt=""/></div><span>{item.name}</span></button>)}
    </div>
    <section className="collection-feature" aria-label="Selected Galaxy concept">
      <div className="collection-art" style={{background:'radial-gradient(ellipse at 50% 58%, '+model.tone+'40, #101015 48%, #060607 78%)'}}>
        <Art key={model.slug} name={model.image} alt={model.name+' in '+model.finish}/>
        <div className="collection-art-caption"><span>{model.finish}</span><span>{active+1} / {models.length}</span></div>
        <button className="collection-arrow previous" type="button" aria-label="Previous concept" onClick={()=>select(active-1)}>‹</button><button className="collection-arrow next" type="button" aria-label="Next concept" onClick={()=>select(active+1)}>›</button>
      </div>
      <div className="collection-copy">
        <div className="collection-topline"><p className="eyebrow">Galaxy Collection</p><button className="icon-button bookmark-action" type="button" aria-pressed={saved.includes(model.slug)} aria-label={saved.includes(model.slug)?'Remove saved '+model.name:'Save '+model.name} onClick={bookmark}><Icon name="bookmark" size={21}/></button></div>
        <h3>{model.name}</h3><p className="collection-tagline">{model.line}</p>
        <dl className="collection-specs" aria-live="polite"><div><dt>Display</dt><dd>{model.display}</dd></div><div><dt>Camera</dt><dd>{model.camera}</dd></div><div><dt>Battery</dt><dd>{model.battery}</dd></div><div><dt>Design</dt><dd>{model.depth} · {model.weight}</dd></div></dl>
        <p className="collection-price">From <strong>{money.format(model.price)}</strong> USD</p>
        <div className="action-row"><Action to={model.slug} primary>Explore {model.name}</Action><Action to={'/studio/?model='+model.slug}>Configure</Action></div>
        <Action to={comparisonPath(model.slug,compareAgainst.slug)}>Compare with {compareAgainst.name}</Action><p role="status" className="collection-status">{message}</p>
      </div>
    </section>
  </div>;
}
