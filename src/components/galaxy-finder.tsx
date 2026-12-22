'use client';

import { useEffect, useState } from 'react';
import { comparisonPath, heritage, models, vision } from '../catalog';
import { Action, Art } from './ui';

const priorities = [
  {id:'carry', title:'Easy to carry', detail:'Weight and one-handed reach', order:['galaxy-s27','galaxy-s27-edge','galaxy-s27-plus','galaxy-s27-ultra',vision.slug,heritage.slug]},
  {id:'camera', title:'Camera controls', detail:'Optical reach and handling', order:[vision.slug,'galaxy-s27-ultra','galaxy-s27-edge','galaxy-s27-plus','galaxy-s27',heritage.slug]},
  {id:'screen', title:'Screen space', detail:'Room for reading and two apps', order:[heritage.slug,'galaxy-s27-ultra',vision.slug,'galaxy-s27-plus','galaxy-s27-edge','galaxy-s27']},
  {id:'battery', title:'Battery capacity', detail:'Proposed charge capacity', order:['galaxy-s27-ultra',vision.slug,heritage.slug,'galaxy-s27-plus','galaxy-s27-edge','galaxy-s27']},
] as const;

const details: Record<string, {highlight: string; tradeoff: string}> = {
  'galaxy-s27': {highlight:'The smallest screen in the S27 lineup makes the far edge easier to reach.', tradeoff:'The 6.3-inch display gives split-screen apps less room.'},
  'galaxy-s27-plus': {highlight:'A 6.7-inch QHD+ screen and dedicated 3× lens give this model room and reach.', tradeoff:'It weighs 24 g more than the compact S27.'},
  'galaxy-s27-edge': {highlight:'A 6.7-inch display fits into a 5.8 mm frame at 162 g.', tradeoff:'The 2× mode uses a crop from the main sensor.'},
  'galaxy-s27-ultra': {highlight:'Dedicated 5× optics, an integrated S Pen, and the highest listed battery capacity.', tradeoff:'The larger body weighs 216 g.'},
  [vision.slug]: {highlight:'The two-stage Capture Key gives you a physical focus and shutter control.', tradeoff:'Vision starts at 512 GB, raising its starting price.'},
  [heritage.slug]: {highlight:'The 8.1-inch inner Canvas fits two apps side by side, with separate Cover and Glance screens.', tradeoff:'The hinge and third display add weight and folded thickness.'},
};

const budgets = [900, 1100, 1400, 1800];
const storageKey = 'galaxy-finder-shortlist';
const price = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0});

function prioritySpecs(model: typeof models[number], priority: typeof priorities[number]['id']) {
  switch (priority) {
    case 'carry': return `${model.weight} · ${model.depth}`;
    case 'camera': return `${model.camera} · ${model.zoom}`;
    case 'screen': return model.display;
    case 'battery': return `${model.battery} proposed capacity`;
  }
}

export function GalaxyFinder() {
  const [priority, setPriority] = useState<typeof priorities[number]>(priorities[0]);
  const [budget, setBudget] = useState(0);
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [status, setStatus] = useState('');
  const results = models.filter(model => !budget || model.price <= budget)
    .sort((a,b) => priority.order.findIndex(slug => slug === a.slug) - priority.order.findIndex(slug => slug === b.slug));
  const saved = shortlist.flatMap(slug => models.filter(model => model.slug === slug));

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (!Array.isArray(stored)) return;
      const valid = stored.filter((slug): slug is string => typeof slug === 'string' && models.some(model => model.slug === slug));
      setShortlist([...new Set(valid)].slice(0, 2));
    } catch { /* The finder still works if storage is unavailable. */ }
  }, []);

  function updateShortlist(slug: string) {
    const removing = shortlist.includes(slug);
    if (!removing && shortlist.length >= 2) {
      setStatus('Remove a saved model to add another.');
      return;
    }
    const next = removing ? shortlist.filter(item => item !== slug) : [...shortlist, slug];
    const name = models.find(model => model.slug === slug)?.name;
    setShortlist(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStatus(removing ? `${name} removed from your shortlist.` : `${name} saved to your shortlist.`);
    } catch {
      setStatus('Shortlist updated for this visit.');
    }
  }

  return <div className="shell finder">
    <div className="finder-layout">
      <aside className="finder-controls">
        <fieldset>
          <legend>What matters most?</legend>
          <div className="finder-priorities">
            {priorities.map(option => <button type="button" className="option" key={option.id} aria-pressed={option === priority}
              onClick={() => setPriority(option)}>
              <strong>{option.title}</strong><span>{option.detail}</span>
            </button>)}
          </div>
        </fieldset>
        <label className="finder-budget">Maximum starting price
          <select value={budget} onChange={event => setBudget(Number(event.target.value))}>
            <option value={0}>Any price</option>
            {budgets.map(limit => <option key={limit} value={limit}>Up to {price.format(limit)}</option>)}
          </select>
        </label>
        <details className="finder-method"><summary>How results are ranked</summary>
          <p>Models within your budget are ordered by your chosen priority. Prices are illustrative USD starting prices, and battery capacity is a concept specification.</p>
        </details>
      </aside>
      <section className="finder-results" aria-labelledby="finder-results-title">
        <header>
          <div><h2 id="finder-results-title">Your matches</h2><p aria-live="polite">{results.length} {results.length === 1 ? 'model' : 'models'} · {priority.title}</p></div>
          {saved.length > 0 && <a className="button secondary" href="#finder-shortlist">Shortlist ({saved.length})</a>}
        </header>
        <ol>
          {results.map((model, index) => <li className="finder-result" key={model.slug}>
            <div className="finder-art"><Art name={model.image} alt={`${model.name} in ${model.finish}`}/></div>
            <div className="finder-result-copy">
              {index === 0 && <p className="eyebrow">BEST MATCH FOR YOUR PRIORITY</p>}
              <h3>{model.name}</h3>
              <p className="finder-price">From {price.format(model.price)}</p>
              <p className="finder-evidence">{prioritySpecs(model, priority.id)}</p>
              <p>{details[model.slug].highlight}</p>
              <p className="finder-tradeoff">{details[model.slug].tradeoff}</p>
              <div className="action-row">
                <Action to={model.slug} aria-label={`Explore ${model.name}`}>Explore model</Action>
                <button className="option" type="button" aria-label={`Shortlist ${model.name}`} aria-pressed={shortlist.includes(model.slug)}
                  onClick={() => updateShortlist(model.slug)}>{shortlist.includes(model.slug) ? 'Shortlisted' : 'Shortlist'}</button>
              </div>
            </div>
          </li>)}
        </ol>
      </section>
    </div>
    <section className="finder-shortlist" id="finder-shortlist" aria-labelledby="finder-shortlist-title">
      <div><h2 id="finder-shortlist-title">Your shortlist</h2>
        <p>{saved.length === 2 ? 'Compare the two devices side by side.' : 'Save up to two models to compare side by side.'}</p>
      </div>
      {saved.length > 0 && <ul>
        {saved.map(model => <li key={model.slug}>{model.name}
          <button className="text-button" type="button" aria-label={`Remove ${model.name}`} onClick={() => updateShortlist(model.slug)}>Remove</button>
        </li>)}
      </ul>}
      {saved.length === 2 && <Action to={comparisonPath(saved[0].slug, saved[1].slug)} primary>Compare shortlisted models</Action>}
      <p className="finder-status" role="status">{status}</p>
    </section>
  </div>;
}
