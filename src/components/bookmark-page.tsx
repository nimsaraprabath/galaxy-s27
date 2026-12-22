'use client';

import { useEffect, useState } from 'react';
import { pageName, routes } from '../catalog';
import { readPages, saveLocal, workspaceKeys } from '../workspace-storage';
import { Icon } from './ui';

export function BookmarkPage({pathname}:{pathname:string}) {
  const slug=pathname.replace(/^\/+|\/+$/g,'');
  const [favorites,setFavorites]=useState<string[]>([]);
  const [status,setStatus]=useState('');
  const available=routes.includes(slug)&&slug!=='my-galaxy'&&slug!=='home';

  useEffect(()=>{
    const refresh=()=>setFavorites(readPages(workspaceKeys.favorites));
    refresh();
    window.addEventListener('galaxy-workspace-change',refresh);
    window.addEventListener('storage',refresh);
    return ()=>{
      window.removeEventListener('galaxy-workspace-change',refresh);
      window.removeEventListener('storage',refresh);
    };
  },[]);

  useEffect(()=>{
    setStatus('');
    if(!available)return;
    const previous=readPages(workspaceKeys.recent);
    saveLocal(workspaceKeys.recent,[slug,...previous.filter(item=>item!==slug)].slice(0,8));
  },[slug,available]);

  if(!available) return null;
  const saved=favorites.includes(slug);
  function toggle(){
    const current=readPages(workspaceKeys.favorites);
    const next=current.includes(slug)?current.filter(item=>item!==slug):[slug,...current];
    if(saveLocal(workspaceKeys.favorites,next))setStatus(next.includes(slug)?pageName(slug)+' saved to My Galaxy.':'Page removed from My Galaxy.');
    else setStatus('Browser storage is unavailable.');
  }
  return <><button className="icon-button bookmark-action" type="button" onClick={toggle} aria-label={saved?'Remove saved '+pageName(slug):'Save '+pageName(slug)} title={saved?'Remove from My Galaxy':'Save to My Galaxy'} aria-pressed={saved}><Icon name="bookmark" size={19}/></button><span className="sr-only" role="status">{status}</span></>;
}
