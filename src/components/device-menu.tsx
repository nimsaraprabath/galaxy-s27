'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { models, path } from '../catalog';
import { Action, Art, Icon } from './ui';

export function DeviceMenu({current}:{current:string}) {
  const [open,setOpen]=useState(false);
  const menu=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);

  useEffect(()=>{
    if(!open)return;
    function outside(event:PointerEvent){if(!menu.current?.contains(event.target as Node))setOpen(false);}
    function escape(event:KeyboardEvent){if(event.key==='Escape'){setOpen(false);trigger.current?.focus();}}
    document.addEventListener('pointerdown',outside);
    document.addEventListener('keydown',escape);
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
  },[open]);

  useEffect(()=>setOpen(false),[current]);
  return <div className="device-menu" ref={menu} onBlur={event=>{if(event.relatedTarget&&!event.currentTarget.contains(event.relatedTarget))setOpen(false);}}>
    <Link href="/series/" aria-current={current==='/series/'?'page':undefined} onClick={()=>setOpen(false)}>Devices</Link>
    <button ref={trigger} type="button" className="device-menu-trigger" aria-label="Browse Galaxy devices" aria-expanded={open} aria-controls="device-mega-panel" onClick={()=>setOpen(value=>!value)}><Icon name="chevron" size={15}/></button>
    {open&&<div className="device-mega-panel" id="device-mega-panel">
      <div className="shell device-mega-inner">
        <div className="device-mega-intro"><p className="eyebrow">The Galaxy Collection</p><h2>Find your perfect Galaxy.</h2><p>Explore the full family of independent concepts.</p><div className="device-mega-actions" onClick={()=>setOpen(false)}><Action to="series" primary>View all devices</Action><Action to="galaxy-advisor">Galaxy Advisor</Action><Action to="compare">Compare models</Action></div></div>
        <div className="device-mega-grid">{models.map(model=><Link key={model.slug} href={path(model.slug)} className="device-mega-card" prefetch={false} onClick={()=>setOpen(false)}><div><Art name={model.image} alt=""/></div><strong>{model.name}</strong><span>{model.finish}</span></Link>)}</div>
      </div>
      <div className="device-mega-footer shell"><span>Galaxy S27 Series · Independent concept</span><button className="text-button" type="button" onClick={()=>{setOpen(false);trigger.current?.focus();}}>Close menu</button></div>
    </div>}
  </div>;
}
