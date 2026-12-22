'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { comparisonPath, finishes, models, pageName, path } from '../catalog';
import { readLocal, readPages, saveLocal, workspaceKeys } from '../workspace-storage';
import { Action, Art, Icon } from './ui';

type Configuration={model:string;finish:string;storage:string};
const money = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});

function readConfiguration():Configuration|null {
  const value=readLocal(workspaceKeys.configuration);
  if(!value || typeof value!=='object')return null;
  const config=value as Partial<Configuration>;
  const model=models.find(item=>item.slug===config.model);
  if(!model || typeof config.storage!=='string' || !model.storage.includes(config.storage) || !finishes.some(finish=>finish.name===config.finish))return null;
  return {model:model.slug,finish:config.finish!,storage:config.storage};
}

export function MyGalaxy() {
  const [favorites,setFavorites]=useState<string[]>([]);
  const [recent,setRecent]=useState<string[]>([]);
  const [shortlist,setShortlist]=useState<string[]>([]);
  const [configuration,setConfiguration]=useState<Configuration|null>(null);
  const [notes,setNotes]=useState('');
  const [status,setStatus]=useState('');
  const [noteStatus,setNoteStatus]=useState('');
  const [ready,setReady]=useState(false);

  useEffect(()=>{
    function refresh(){
      setFavorites(readPages(workspaceKeys.favorites));
      setRecent(readPages(workspaceKeys.recent));
      setShortlist(readPages(workspaceKeys.shortlist).filter(slug=>models.some(model=>model.slug===slug)).slice(0,2));
      setConfiguration(readConfiguration());
    }
    refresh();
    const storedNotes=readLocal(workspaceKeys.notes);
    if(typeof storedNotes==='string')setNotes(storedNotes);
    setReady(true);
    window.addEventListener('galaxy-workspace-change',refresh);
    window.addEventListener('storage',refresh);
    return ()=>{window.removeEventListener('galaxy-workspace-change',refresh);window.removeEventListener('storage',refresh);};
  },[]);

  function removeFavorite(slug:string){
    if(!saveLocal(workspaceKeys.favorites,readPages(workspaceKeys.favorites).filter(item=>item!==slug)))setStatus('Browser storage is unavailable.');
    else setStatus(pageName(slug)+' removed.');
  }
  function saveNotes(){
    setNoteStatus(saveLocal(workspaceKeys.notes,notes)?'Notes saved in this browser.':'Browser storage is unavailable.');
  }
  function exportWorkspace(){
    const lines=['My Galaxy — concept workspace','', 'Saved pages:',...favorites.map(page=>'- '+pageName(page)), '', 'Shortlist:',...shortlist.map(page=>'- '+pageName(page)), '', 'Configuration:',configuration?configuration.model+' · '+configuration.finish+' · '+configuration.storage:'No saved configuration','', 'Notes:',notes];
    const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
    const anchor=document.createElement('a');anchor.href=url;anchor.download='my-galaxy-workspace.txt';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    setStatus('Workspace export created.');
  }
  const configuredModel=models.find(model=>model.slug===configuration?.model);
  return <div className="shell workspace">
    <header className="workspace-overview">
      <div><p className="eyebrow">Your personal space</p><h2>Welcome to My Galaxy.</h2><p>Keep the concept devices and features you care about in one place.</p><div className="action-row"><Action to="galaxy-advisor" primary>Find my perfect Galaxy</Action><button className="button secondary" type="button" disabled={!ready} onClick={exportWorkspace}>Export workspace</button></div></div>
      <div className="workspace-stat-grid"><div><span>Saved pages</span><strong>{favorites.length}</strong></div><div><span>Shortlisted devices</span><strong>{shortlist.length}</strong></div><div><span>Saved build</span><strong>{configuration?1:0}</strong></div><div><span>Recent pages</span><strong>{recent.length}</strong></div></div>
    </header>
    <div className="workspace-duo">
      <section className="workspace-panel" aria-labelledby="workspace-build-title"><div className="workspace-panel-heading"><Icon name="phone"/><h2 id="workspace-build-title">Your Galaxy build</h2></div>
        {configuredModel&&configuration?<div className="workspace-device"><Art name={configuredModel.image} alt={configuredModel.name+' concept'}/><div><p className="eyebrow">Saved configuration</p><h3>{configuredModel.name}</h3><p>{configuration.finish} · {configuration.storage}</p><p>From {money.format(configuredModel.price)} USD</p><Action to="studio" primary>Resume build</Action></div></div>:<div className="workspace-empty"><p>Your saved Design Studio configuration will appear here.</p><Action to="studio" primary>Create a design</Action></div>}
      </section>
      <section className="workspace-panel" aria-labelledby="workspace-shortlist-title"><div className="workspace-panel-heading"><Icon name="check"/><h2 id="workspace-shortlist-title">Your shortlist</h2></div>
        {shortlist.length?<><div className="workspace-shortlist">{shortlist.map(slug=>{const model=models.find(item=>item.slug===slug)!;return <Link href={path(slug)} className="workspace-shortlisted" key={slug}><Art name={model.image} alt=""/><span><strong>{model.name}</strong><small>{money.format(model.price)} USD</small></span></Link>;})}</div><div className="action-row">{shortlist.length===2&&<Action to={comparisonPath(shortlist[0],shortlist[1])} primary>Compare shortlist</Action>}<Action to="find-your-galaxy">Manage devices</Action></div></>:<div className="workspace-empty"><p>Shortlist up to two devices with Galaxy Finder.</p><Action to="find-your-galaxy">Start your shortlist</Action></div>}
      </section>
    </div>
    <div className="workspace-duo">
      <section className="workspace-panel" aria-labelledby="workspace-favorites-title"><div className="workspace-panel-heading"><Icon name="bookmark"/><h2 id="workspace-favorites-title">Saved pages</h2></div>
        {favorites.length?<ul className="workspace-links">{favorites.map(slug=><li key={slug}><Link href={path(slug)}>{pageName(slug)}</Link><button className="icon-button" type="button" aria-label={'Remove '+pageName(slug)} onClick={()=>removeFavorite(slug)}><Icon name="close" size={16}/></button></li>)}</ul>:<div className="workspace-empty"><p>Use the bookmark button in the header on any concept page to save it here.</p><Action to="directory">Explore the website</Action></div>}
      </section>
      <section className="workspace-panel" aria-labelledby="workspace-recent-title"><div className="workspace-panel-heading"><Icon name="calendar"/><h2 id="workspace-recent-title">Continue exploring</h2></div>
        {recent.length?<><ul className="workspace-links">{recent.map(slug=><li key={slug}><Link href={path(slug)}>{pageName(slug)} <span aria-hidden="true">↗</span></Link></li>)}</ul><button className="text-button" type="button" onClick={()=>{if(!saveLocal(workspaceKeys.recent,[]))setStatus('Browser storage is unavailable.');else setStatus('Recent pages cleared.');}}>Clear recent pages</button></>:<div className="workspace-empty"><p>Recently viewed concept pages will appear here.</p></div>}
      </section>
    </div>
    <section className="workspace-panel workspace-notes" aria-labelledby="workspace-notes-title"><div className="workspace-panel-heading"><Icon name="notes"/><h2 id="workspace-notes-title">Personal notes</h2></div><label className="sr-only" htmlFor="workspace-notes">Personal notes</label><textarea id="workspace-notes" rows={5} maxLength={10000} value={notes} disabled={!ready} onChange={event=>{setNotes(event.target.value);setNoteStatus('Unsaved changes');}} placeholder="Capture ideas, preferred devices, feature questions or feedback…"/><div className="action-row"><button type="button" className="button primary" disabled={!ready} onClick={saveNotes}>Save notes</button><Action to="/galaxy-labs/#notes">Open Notes Assistant</Action><p role="status">{noteStatus}</p></div></section>
    <p className="workspace-caption" role="status">{status||'Your workspace is stored locally in this browser.'}</p>
  </div>;
}
