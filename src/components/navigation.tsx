'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { models, pageName, path, sections, stories } from '../catalog';
import { Action, Art, Icon, Mark } from './ui';
import { readPages, workspaceKeys } from '../workspace-storage';
import { Appearance } from './appearance';
import { BookmarkPage } from './bookmark-page';
import { DeviceMenu } from './device-menu';

const quicklinks = [
  {slug:'series',label:'Explore the lineup',detail:'Six distinct Galaxy concepts',icon:'phone'},
  {slug:'galaxy-advisor',label:'Find your Galaxy',detail:'Recommendations for your priorities',icon:'sliders'},
  {slug:'launch',label:'Launch experience',detail:'Watch the interactive keynote',icon:'play'},
  {slug:'galaxy-labs',label:'Galaxy Labs',detail:'Explore interactive tools',icon:'sparkle'},
  {slug:'studio',label:'Design Studio',detail:'Build your personal configuration',icon:'settings'},
  {slug:'my-galaxy',label:'My Galaxy',detail:'Saved devices and your workspace',icon:'bookmark'},
] as const;

const links = [['galaxy-heritage','Heritage'],['camera','Camera'],['galaxy-ai','Galaxy AI'],['one-ui','One UI'],['compare','Compare'],['galaxy-labs','Labs']];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const current = pathname.endsWith('/') ? pathname : pathname + '/';
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [recent,setRecent] = useState<string[]>([]);

  function openMenu(focusSearch = false) {
    setQuery('');
    setRecent(readPages(workspaceKeys.recent));
    if (!dialog.current?.open) dialog.current?.showModal();
    if (focusSearch) input.current?.focus();
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setQuery('');
        setRecent(readPages(workspaceKeys.recent));
        if (!dialog.current?.open) dialog.current?.showModal();
        input.current?.focus();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matchingSections = sections.map(([name, pages]) => [name, pages.filter(page => {
    const model = models.find(item => item.slug === page);
    const story = stories[page];
    const content = [pageName(page), name, page, model?.line, model?.finish, model?.camera, model?.display, model?.battery, model?.pen, model?.chip, story?.[1], story?.[2]].join(' ').toLowerCase();
    return terms.every(term => content.includes(term));
  })] as const).filter(([,pages]) => pages.length);
  const results = matchingSections.flatMap(([,pages])=>pages);
  const resultCount = results.length;
  const normalized = query.trim().toLowerCase();
  const rank = (slug:string) => {
    const label=pageName(slug).toLowerCase();
    return label===normalized?3:label.startsWith(normalized)?2:label.includes(normalized)?1:0;
  };
  const best = normalized ? [...results].sort((a,b)=>rank(b)-rank(a))[0] : undefined;
  const bestModel = models.find(model=>model.slug===best);

  function openResult(slug:string){
    dialog.current?.close();
    router.push(path(slug));
  }

  return <>
    <a className="skip-link" href="#content">Skip to content</a>
    <header className="topbar">
      <div className="shell topbar-inner">
        <Link href="/" aria-label="Samsung concept home"><Mark/></Link>
        <nav className="desktop-nav" aria-label="Main navigation"><DeviceMenu current={current}/>{links.map(([slug,label]) => <Link key={slug} href={path(slug)} aria-current={current === path(slug) ? 'page' : undefined}>{label}</Link>)}</nav>
        <div className="top-actions">
          <button className="icon-button search-button" aria-label="Search pages (Control or Command K)" onClick={() => openMenu(true)}><Icon name="search" size={20}/></button>
          <Appearance/>
          <BookmarkPage pathname={current}/>
          <Link href="/account/" className="account-link">Account</Link>
          <div className="header-studio"><Action to="my-galaxy">My Galaxy</Action></div>
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => openMenu()}><Icon name="menu"/></button>
        </div>
      </div>
    </header>
    <dialog className="nav-dialog" ref={dialog} aria-labelledby="nav-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="dialog-inner"><div className="dialog-top"><h2 id="nav-title">Explore Galaxy</h2><button className="icon-button" aria-label="Close navigation" onClick={() => dialog.current?.close()}><Icon name="close"/></button></div>
        <div className="action-row nav-account"><Link className="button secondary" href="/account/" onClick={() => dialog.current?.close()}>Account</Link><Link className="button primary" href="/my-galaxy/" onClick={() => dialog.current?.close()}>My Galaxy</Link></div>
        <div className="nav-command-search"><Icon name="search" size={22}/><label className="sr-only" htmlFor="page-search">Search pages</label><input id="page-search" ref={input} type="search" value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event=>{if(event.key==='Enter'&&best){event.preventDefault();openResult(best);}}} placeholder="Search devices, features and specs"/><kbd>Enter ↵</kbd></div>
        {!normalized&&<><div className="nav-quicklinks">{quicklinks.map(item=><Link key={item.slug} className="nav-quick-card" href={path(item.slug)} onClick={()=>dialog.current?.close()} prefetch={false}><Icon name={item.icon} size={22}/><div><strong>{item.label}</strong><br/><span>{item.detail}</span></div></Link>)}</div>{recent.length>0&&<div className="nav-recent"><span>Recently viewed</span>{recent.slice(0,4).map(slug=><Link href={path(slug)} key={slug} prefetch={false} onClick={()=>dialog.current?.close()}>{pageName(slug)}</Link>)}</div>}</>}
        {best&&<Link className="nav-result-best" href={path(best)} prefetch={false} onClick={()=>dialog.current?.close()}>{bestModel?<Art name={bestModel.image} alt=""/>:<Icon name="search" size={30}/>}<div><p className="eyebrow">Top result</p><strong>{pageName(best)}</strong><p>{bestModel?.line??stories[best]?.[1]??'Explore this Galaxy concept experience.'}</p></div><span>Open ↵</span></Link>}
        {query.trim() && <p className="nav-search-count" role="status">{resultCount} {resultCount === 1 ? 'page' : 'pages'} found</p>}
        <div className="directory-grid">{matchingSections.map(([section,pages]) => <section key={section}><h3>{section}</h3><ul>{pages.map(page => <li key={page}><Link href={path(page)} prefetch={false} onClick={() => dialog.current?.close()} aria-current={current === path(page) ? 'page' : undefined}>{pageName(page)}</Link></li>)}</ul></section>)}</div>
        {!matchingSections.length && <p>Try another device, feature or specification.</p>}
      </div>
    </dialog>
  </>;
}
