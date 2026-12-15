'use client';

import { useState } from 'react';
import { heritageDisplays } from '../catalog';
import { Art, Icon } from './ui';

export function HeritageDemo() {
  const [screen, setScreen] = useState(0);
  const [note, setNote] = useState('Meet at the station at 4:30.');
  const [playing, setPlaying] = useState(false);
  const display = heritageDisplays[screen];

  return <section className="shell heritage-section" id="heritage-demo" aria-labelledby="heritage-demo-title">
    <div className="heritage-heading">
      <p className="eyebrow">ONE UI 9.6 CONCEPT</p>
      <h2 id="heritage-demo-title">Try all three screens.</h2>
      <p>Edit the note on Cover, open Canvas to keep working, then switch to Glance for media controls.</p>
    </div>
    <div className="heritage-demo">
      <div className="heritage-demo-art"><Art key={display.image} name={display.image} alt={display.alt}/></div>
      <div className="heritage-demo-controls">
        <div className="options" role="group" aria-label="Heritage display">
          {heritageDisplays.map((item, index) => <button type="button" key={item.name} className="option"
            aria-pressed={index === screen} onClick={() => setScreen(index)}>{item.name}</button>)}
        </div>
        <div aria-live="polite">
          <h3>{display.size} {display.name}</h3>
          <p>{display.copy}</p>
        </div>
        {screen < 2 ? <div className={screen === 1 ? 'heritage-workspace app-pair' : 'heritage-workspace'}>
          <label>Trip note<textarea value={note} onChange={event => setNote(event.target.value)} maxLength={160} rows={3}/></label>
          {screen === 1 && <div className="heritage-calendar"><Icon name="calendar"/><strong>Today</strong><span>16:30 · Meet at the station</span></div>}
        </div> : <div className="heritage-glance">
          <Icon name="notes"/>
          <div><strong>Evening mix</strong><span role="status">{playing ? 'Playing · demo' : 'Paused · demo'}</span></div>
          <button type="button" className="button secondary" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
        </div>}
      </div>
    </div>
  </section>;
}
