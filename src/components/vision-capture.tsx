'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Art, Icon } from './ui';

const lenses = [
  {name:'Ultrawide', label:'0.6×', scale:1},
  {name:'Main', label:'1×', scale:1.67},
  {name:'Telephoto', label:'5×', scale:8.33},
] as const;

export function VisionCapture() {
  const [lensIndex, setLensIndex] = useState(1);
  const [exposure, setExposure] = useState(0);
  const [phase, setPhase] = useState<'preview' | 'focused' | 'captured'>('preview');
  const lens = lenses[lensIndex];
  const captured = phase === 'captured';
  const exposureLabel = `${exposure > 0 ? '+' : ''}${exposure.toFixed(1)} EV`;

  function selectLens(index: number) {
    setLensIndex(index);
    setPhase('preview');
  }

  return <section className="shell vision-section" id="capture-lab" aria-labelledby="capture-title">
    <div className="vision-section-heading motion-reveal">
      <p className="eyebrow">CAPTURE KEY DEMO</p>
      <h2 id="capture-title">Frame a blue-hour shot.</h2>
      <p>Choose a lens and set the exposure. Half-press to lock focus, then capture the frame.</p>
    </div>
    <div className="vision-viewfinder" data-phase={phase} style={{'--lens-magnification':lens.scale} as CSSProperties}>
      <Art name="vision-blue-hour" alt="Illustrative blue-hour street with a bronze lantern in the center"/>
      <div className="vision-exposure" style={{opacity:Math.abs(exposure) / 8, background:exposure > 0 ? '#fff6df' : '#030408'}}/>
      <div className="vision-grid" aria-hidden="true"/>
      <span className="vision-focus" aria-hidden="true"/>
      <span className="vision-viewfinder-label">{captured ? 'CAPTURED' : lens.name.toUpperCase()} · {lens.label}</span>
    </div>
    <div className="vision-control-bar">
      <div className="options" role="group" aria-label="Simulated lens">
        {lenses.map((choice, index) => (
          <button key={choice.name} className="option" aria-pressed={lensIndex === index}
            aria-label={`${choice.name} ${choice.label}`} onClick={() => selectLens(index)} disabled={captured}>
            {choice.label}
          </button>
        ))}
      </div>
      <label className="vision-exposure-control">
        Exposure <span>{exposureLabel}</span>
        <input type="range" min={-2} max={2} step={0.5} value={exposure} disabled={captured}
          onChange={event => {setExposure(Number(event.target.value)); setPhase('preview');}}/>
      </label>
      <div className="action-row">
        <button className="button secondary" aria-pressed={phase === 'focused'} disabled={captured}
          onClick={() => setPhase('focused')}>Half-press</button>
        <button className="button primary" onClick={() => setPhase(captured ? 'preview' : 'captured')}>
          <Icon name="camera" size={18}/>{captured ? 'Retake' : 'Capture'}
        </button>
      </div>
    </div>
    <p className="vision-demo-status" aria-live="polite">
      {captured ? `Frame captured at ${lens.label}, ${exposureLabel}.` : phase === 'focused' ? 'Focus locked on the lantern.' : 'Simulated viewfinder using an illustrative scene.'}
    </p>
  </section>;
}
