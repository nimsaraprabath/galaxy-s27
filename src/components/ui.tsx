import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { pageName, path } from '../catalog';
import { artDimensions } from '../art-dimensions';

const glyphs = {
  chevron:'m5 9 7 7 7-7',
  pause:'M9 5v14m6-14v14',
  previous:'M6 5v14m12-14-9 7 9 7z',
  next:'M18 5v14M6 5l9 7-9 7z',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
  sparkle: 'M12 2c1.5 6.2 3.8 8.5 10 10-6.2 1.5-8.5 3.8-10 10-1.5-6.2-3.8-8.5-10-10C8.2 10.5 10.5 8.2 12 2Z M19 2v4m-2-2h4',
  camera: 'M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  chip: 'M7 7h10v10H7z M3 9h4m-4 6h4m10-6h4m-4 6h4M9 3v4m6-4v4M9 17v4m6-4v4m-5-11h4v4h-4z',
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z m2 17h4',
  search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 5 5',
  menu: 'M3 7h18M3 12h18M3 17h18', close: 'm6 6 12 12M6 18 18 6',
  play: 'm9 5 11 7-11 7Z', check:'m5 12 5 5 10-10',
  wifi: 'M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0m-11 4a5 5 0 0 1 8 0m-4 4h.01',
  moon: 'M20 15a8.5 8.5 0 0 1-11-11 8.5 8.5 0 1 0 11 11Z',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19',
  battery: 'M3 7h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm19 3v4m-12 0 2-4h-2l2-2',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-3v6m10-6v6M3 11h18',
  sliders:'M4 6h16M4 12h16M4 18h16M8 4v4m7 2v4m-5 2v4',
  settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM10 3h4l.5 2.3 2 .9 2-.9 2 3.5-1.6 1.5v2.4l1.6 1.5-2 3.5-2-.9-2 .9L14 20h-4l-.5-2.3-2-.9-2 .9-2-3.5 1.6-1.5v-2.4L3.5 8.8l2-3.5 2 .9 2-.9L10 3Z',
  notes:'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5',
  appearance:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0v18m1-16 5 5m-5-1 7 7m-7-3 5 5',
} as const;

export function Icon({name, size = 22}: {name: keyof typeof glyphs; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={glyphs[name]}/></svg>;
}

export function Mark() {
  return <span className="wordmark">SAMSUNG</span>;
}

export function Action({to, children, primary = false, ...props}: {to: string; children?: ReactNode; primary?: boolean} & Omit<ComponentProps<typeof Link>, 'href'>) {
  return <Link {...props} href={to.startsWith('/') ? to : path(to)} className={`button ${primary ? 'primary' : 'secondary'}`}>{children ?? pageName(to)}</Link>;
}

export function Related({pages}: {pages: string[]}) {
  return <section className="shell related" aria-label="Related pages"><h2>Keep exploring</h2><div className="action-row">{pages.map(page => <Action key={page} to={page}/>)}</div></section>;
}

export function Intro({label, title, children}: {label: string; title: string; children?: ReactNode}) {
  return <header className="shell page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1>{children && <p className="lede">{children}</p>}</header>;
}

export function Art({name, alt, className = '', eager = false, priority = false}: {name: string; alt: string; className?: string; eager?: boolean; priority?: boolean}) {
  const dimensions = artDimensions[name];
  return <img className={className} src={`/assets/${name}.webp`} alt={alt} width={dimensions?.[0]} height={dimensions?.[1]} loading={eager || priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async"/>;
}
