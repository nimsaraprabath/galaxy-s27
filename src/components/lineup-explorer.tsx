'use client';

import { useState } from 'react';
import { models, comparisonPath } from '../catalog';
import { Action, Art } from './ui';

const sortOptions = [
  ['featured', 'Featured'],
  ['price', 'Starting price'],
  ['weight', 'Lightest first'],
  ['battery', 'Largest battery'],
] as const;
type Sort = typeof sortOptions[number][0];

const number = (value: string) => Number.parseFloat(value.replaceAll(',', ''));
const price = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0});

export function LineupExplorer() {
  const [sort, setSort] = useState<Sort>('featured');
  const [budget, setBudget] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const visible = models.filter(model => !budget || model.price <= budget);
  if (sort === 'price') visible.sort((a,b) => a.price - b.price);
  if (sort === 'weight') visible.sort((a,b) => number(a.weight) - number(b.weight));
  if (sort === 'battery') visible.sort((a,b) => number(b.battery) - number(a.battery));

  function toggle(slug: string) {
    setSelected(current => current.includes(slug)
      ? current.filter(item => item !== slug)
      : [...current.slice(-1), slug]);
  }

  return <section className="lineup-explorer" aria-label="Find and compare devices">
    <div className="lineup-toolbar">
      <label>Sort by<select value={sort} onChange={event => setSort(event.target.value as Sort)}>
        {sortOptions.map(([value,label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      <label>Starting price<select value={budget} onChange={event => setBudget(Number(event.target.value))}>
        <option value={0}>Any price</option>
        {[900,1100,1400,1800].map(limit => <option key={limit} value={limit}>Up to {price.format(limit)}</option>)}
      </select></label>
      <p role="status">{visible.length} of {models.length} concepts</p>
    </div>
    <div className="explorer-grid">
      {visible.map(model => <article className="explorer-card" key={model.slug}>
        <div className="model-art"><Art name={model.image} alt={model.name + ' in ' + model.finish}/></div>
        <div className="explorer-copy">
          <h3>{model.name}</h3>
          <p>{model.line}</p>
          <strong>From {price.format(model.price)}</strong>
          <dl><div><dt>Display</dt><dd>{model.display}</dd></div><div><dt>Battery</dt><dd>{model.battery}</dd></div><div><dt>Weight</dt><dd>{model.weight}</dd></div></dl>
          <div className="action-row">
            <Action to={model.slug}>Explore</Action>
            <button type="button" className="option" aria-pressed={selected.includes(model.slug)} aria-label={'Compare ' + model.name} onClick={() => toggle(model.slug)}>{selected.includes(model.slug) ? 'Selected' : 'Compare'}</button>
          </div>
        </div>
      </article>)}
    </div>
    <div className="lineup-selection" aria-live="polite">
      <div><strong>{selected.length ? selected.map(slug => models.find(model => model.slug === slug)?.name).join(' + ') : 'Compare two devices'}</strong>
      <p>{selected.length === 2 ? 'Ready to compare.' : 'Select up to two concepts from the lineup.'}</p></div>
      {selected.length > 0 && <button type="button" className="option" onClick={() => setSelected([])}>Clear</button>}
      {selected.length === 2 && <Action to={comparisonPath(selected[0], selected[1])} primary>Compare devices</Action>}
    </div>
  </section>;
}
