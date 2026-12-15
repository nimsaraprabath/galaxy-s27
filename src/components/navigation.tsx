'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { pageName, path, sections } from '../catalog';
import { Action, Icon, Mark } from './ui';
import { Appearance } from './appearance';

const links = [['series','Devices'],['galaxy-heritage','Heritage'],['camera','Camera'],['galaxy-ai','Galaxy AI'],['one-ui','One UI'],['compare','Compare']];

export function Navigation() {
  const current = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  function openMenu(focusSearch = false) {
    setQuery('');
    dialog.current?.showModal();
    if (focusSearch) input.current?.focus();
  }

  const matchingSections = sections.map(([name, pages]) => [name, pages.filter(page => `${pageName(page)} ${name}`.toLowerCase().includes(query.trim().toLowerCase()))] as const).filter(([,pages]) => pages.length);

  return <>
    <a className="skip-link" href="#content">Skip to content</a>
    <header className="topbar">
      <div className="shell topbar-inner">
        <Link href="/" aria-label="Samsung concept home"><Mark/></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(([slug,label]) => <Link key={slug} href={path(slug)} aria-current={current === path(slug) ? 'page' : undefined}>{label}</Link>)}</nav>
        <div className="top-actions">
          <button className="icon-button search-button" aria-label="Search pages" onClick={() => openMenu(true)}><Icon name="search" size={20}/></button>
          <Appearance/>
          <Link href="/account/" className="account-link">Account</Link>
          <div className="header-studio"><Action to="studio">Design Studio</Action></div>
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => openMenu()}><Icon name="menu"/></button>
        </div>
      </div>
    </header>
    <dialog className="nav-dialog" ref={dialog} aria-labelledby="nav-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="dialog-inner"><div className="dialog-top"><h2 id="nav-title">Explore Galaxy</h2><button className="icon-button" aria-label="Close navigation" onClick={() => dialog.current?.close()}><Icon name="close"/></button></div>
        <Link className="button secondary nav-account" href="/account/" onClick={() => dialog.current?.close()}>Account</Link>
        <label className="sr-only" htmlFor="page-search">Search pages</label><input id="page-search" ref={input} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search devices, features and demos"/>
        <div className="directory-grid">{matchingSections.map(([section,pages]) => <section key={section}><h3>{section}</h3><ul>{pages.map(page => <li key={page}><Link href={path(page)} onClick={() => dialog.current?.close()} aria-current={current === path(page) ? 'page' : undefined}>{pageName(page)}</Link></li>)}</ul></section>)}</div>
        {!matchingSections.length && <p role="status">No matching pages.</p>}
      </div>
    </dialog>
  </>;
}
