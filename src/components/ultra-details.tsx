'use client';

import { useState } from 'react';
import { ultra } from '../catalog';
import { Art } from './ui';

const details = [
  {name:'Titanium finish', view:'finish', alt:'Front and back of the Ultra concept resting on a slate plinth', copy:'A satin Titanium Violet frame wraps the flat display. The muted finish lets the machining and contours catch the light.'},
  {name:'Camera system', view:'camera', alt:'Separate rear lens rings, flash and fine titanium texture', copy:'The concept combines a 200 MP main camera and a dedicated 5× optical telephoto. Separate rings sit above the satin back.'},
  {name:'S Pen', view:'pen', alt:'Charcoal S Pen with a side button and pointed tip beside the Ultra concept', copy:'The built-in S Pen is designed for sketching, selecting and marking up notes on the 6.9-inch display.'},
] as const;

export function UltraDetails() {
  const [index, setIndex] = useState(0);
  const selected = details[index];

  return <section className="shell ultra-details interior-anchor" id="ultra-details" aria-labelledby="ultra-details-title">
    <figure className="ultra-detail-media" data-view={selected.view}>
      <Art name={ultra.image} alt={selected.alt} eager/>
    </figure>
    <div className="ultra-detail-copy">
      <h2 id="ultra-details-title">A closer look</h2>
      <div className="options" role="group" aria-label="Ultra details">
        {details.map((detail, itemIndex) => <button key={detail.name} type="button" className="option"
          aria-pressed={index === itemIndex} onClick={() => setIndex(itemIndex)}>{detail.name}</button>)}
      </div>
      <p aria-live="polite">{selected.copy}</p>
    </div>
  </section>;
}
