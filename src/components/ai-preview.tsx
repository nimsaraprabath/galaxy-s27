'use client';

import { useState } from 'react';
import { AIDemo } from './experiences';
import { Action, Icon } from './ui';

const tools = [
  {id:'now-brief', label:'Now Brief', detail:'Your day, at a glance', icon:'calendar'},
  {id:'writing-assist', label:'Writing Assist', detail:'Find the right tone', icon:'notes'},
  {id:'live-translate', label:'Live Translate', detail:'Explore four languages', icon:'sparkle'},
  {id:'photo-assist', label:'Photo Assist', detail:'Preview a color edit', icon:'camera'},
] as const;

export function AIPreview() {
  const [active,setActive] = useState<typeof tools[number]>(tools[0]);
  return <section className="shell premium-ai" aria-labelledby="premium-ai-title">
    <div className="premium-heading">
      <p className="eyebrow"><Icon name="sparkle" size={16}/> Galaxy AI</p>
      <h2 id="premium-ai-title">Everyday brilliance.</h2>
      <p>Explore four interactive concept experiences designed around the way you work, create and communicate.</p>
    </div>
    <div className="premium-ai-grid">
      <div className="premium-ai-menu" role="group" aria-label="Galaxy AI experiences">
        {tools.map(tool => <button type="button" key={tool.id} aria-pressed={active.id === tool.id} onClick={() => setActive(tool)}>
          <span className="premium-ai-icon"><Icon name={tool.icon}/></span>
          <span><strong>{tool.label}</strong><small>{tool.detail}</small></span>
          <span className="premium-ai-arrow" aria-hidden="true">↗</span>
        </button>)}
      </div>
      <div className="premium-ai-demo">
        <AIDemo key={active.id} kind={active.id}/>
        <div className="premium-ai-bottom"><p>Interactive sample · Runs in your browser</p><Action to={active.id}>Explore {active.label}</Action></div>
      </div>
    </div>
  </section>;
}
