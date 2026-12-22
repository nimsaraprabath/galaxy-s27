'use client';

import { useEffect, useState } from 'react';
import { Icon } from './ui';

type Theme = 'graphite' | 'indigo';
const storageKey = 'galaxy-appearance-v2';

export function Appearance() {
  const [theme, setTheme] = useState<Theme>('graphite');

  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey) === 'indigo') {
        document.documentElement.dataset.theme = 'indigo';
        setTheme('indigo');
      }
    } catch { /* The default palette works without browser storage. */ }
  }, []);

  function toggleTheme() {
    const next = theme === 'graphite' ? 'indigo' : 'graphite';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(storageKey, next);
    } catch { /* The current page can still use the selected palette. */ }
  }

  const label = theme === 'graphite' ? 'Switch to Indigo theme' : 'Switch to Black 2.0 theme';
  return <button type="button" className="icon-button theme-button" aria-label={label} title={label} onClick={toggleTheme}>
    <Icon name="appearance" size={19}/>
  </button>;
}
