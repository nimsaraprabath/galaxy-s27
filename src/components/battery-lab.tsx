'use client';

import { useState } from 'react';
import { models } from '../catalog';
import { Action } from './ui';

const profiles = [
  {name:'Reading & messaging', rate:220},
  {name:'Video & social media', rate:420},
  {name:'Gaming & camera', rate:750},
];

export function BatteryLab() {
  const [profile,setProfile] = useState(1);
  const [hours,setHours] = useState(4);
  const [charge,setCharge] = useState(85);
  const rate = profiles[profile].rate;
  return <section className="shell battery-lab" aria-labelledby="battery-lab-title">
    <div className="section-heading"><div><h2 id="battery-lab-title">Battery planning lab</h2><p>Explore how usage and a charge limit affect a simple capacity estimate.</p></div></div>
    <div className="battery-lab-grid">
      <div className="battery-controls">
        <fieldset><legend>Usage pattern</legend>
          {profiles.map((item,index) => <button className="option" type="button" key={item.name} aria-pressed={profile === index} onClick={() => setProfile(index)}>{item.name}</button>)}
        </fieldset>
        <label>Active usage <strong>{hours} hours</strong><input type="range" min="1" max="12" value={hours} onChange={event => setHours(Number(event.target.value))}/></label>
        <label>Starting charge <strong>{charge}%</strong><input type="range" min="20" max="100" step="5" value={charge} onChange={event => setCharge(Number(event.target.value))}/></label>
        <p className="battery-note">Illustrative calculation using a fixed {rate} mAh per hour and the proposed device capacities. Real usage varies with hardware, signal, temperature and workload.</p>
      </div>
      <div className="battery-results" aria-live="polite">
        {models.map(model => {
          const capacity = Number.parseInt(model.battery.replaceAll(',', ''),10);
          const remaining = Math.max(0, Math.round(charge - hours * rate / capacity * 100));
          return <article key={model.slug}>
            <div><h3>{model.name}</h3><strong>{remaining}%</strong></div>
            <meter min="0" max="100" value={remaining} aria-label={model.name + ' estimated remaining charge'}>{remaining}%</meter>
            <p>{model.battery} · {remaining === 0 ? 'Estimated charge depleted' : 'Estimated remaining charge'}</p>
          </article>;
        })}
      </div>
    </div>
    <div className="action-row"><Action to="compare">Compare specifications</Action><Action to="find-your-galaxy">Find your Galaxy</Action></div>
  </section>;
}
