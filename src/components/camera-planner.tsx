'use client';

import { useState } from 'react';
import { ultra } from '../catalog';
import { Action, Art } from './ui';

const scenes = [
  {title:'Street at dusk', image:'vision-blue-hour', alt:'Illustrative blue-hour street with a single glowing lamp', lens:'1× main', plan:'Expose for the lamps first, then brace the phone and hold through the capture sequence.', detail:'Use the wide view to preserve the blue sky and the reflection together.', page:'nightography'},
  {title:'Distant detail', image:'night', alt:'Illustrative mountain ridge and violet aurora beyond a lake', lens:'5× on Ultra or Vision', plan:'Find the ridge at 1× first. Switch to the telephoto lens when you have a subject and want a tighter composition.', detail:'Keep the phone steady when you zoom. Small movements are more visible in a narrow frame.', page:'space-zoom'},
  {title:'Product close-up', image:ultra.image, alt:'Studio concept render showing the Ultra camera system', lens:'1× main', plan:'Move the light to one side and watch the highlight along the lens rim. Check your minimum focus distance before moving in.', detail:'If the phone is too close to focus, step back and trim the frame during review.', page:'photo-assist'},
] as const;

export function CameraPlanner() {
  const [choice, setChoice] = useState(0);
  const scene = scenes[choice];

  return <section className="shell camera-planner" id="shot-planner" aria-labelledby="shot-planner-title">
    <div className="section-heading"><h2 id="shot-planner-title">Plan the shot</h2></div>
    <div className="camera-planner-stage">
      <figure>
        <Art key={scene.image} name={scene.image} alt={scene.alt} eager/>
        <figcaption>Illustrative scene</figcaption>
      </figure>
      <div className="camera-planner-copy">
        <div className="options" role="group" aria-label="Shooting scenario">
          {scenes.map((item, index) => <button type="button" className="option" key={item.title}
            aria-pressed={index === choice} onClick={() => setChoice(index)}>{item.title}</button>)}
        </div>
        <div aria-live="polite">
          <h3>{scene.lens}</h3>
          <p>{scene.plan}</p>
          <p>{scene.detail}</p>
        </div>
        <Action to={scene.page}/>
      </div>
    </div>
  </section>;
}
