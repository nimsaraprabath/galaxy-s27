import { routes } from './catalog';

export const workspaceKeys = {
  favorites:'galaxy-workspace-favorites',
  recent:'galaxy-workspace-recent',
  notes:'galaxy-workspace-notes',
  shortlist:'galaxy-finder-shortlist',
  configuration:'galaxy-s27-configuration',
} as const;

export function readLocal(key:string): unknown {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null'); }
  catch { return null; }
}

export function readPages(key:string):string[] {
  const value=readLocal(key);
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item):item is string=>typeof item==='string' && routes.includes(item) && item!=='home' && item!=='my-galaxy'))];
}

export function saveLocal(key:string,value:unknown):boolean {
  try {
    localStorage.setItem(key,JSON.stringify(value));
    window.dispatchEvent(new Event('galaxy-workspace-change'));
    return true;
  } catch { return false; }
}
