'use client';

import { useState } from 'react';

const reference = 'https://oneui-one.vercel.app/';

export function OneUIReference() {
  const [open, setOpen] = useState(false);

  return <section className="shell reference-lab" aria-labelledby="reference-title">
    <div className="reference-heading">
      <h2 id="reference-title">One UI Web OS</h2>
      <div className="action-row">
        <button type="button" className="button secondary" aria-expanded={open} aria-controls="reference-frame"
          onClick={() => setOpen(!open)}>{open ? 'Close simulator' : 'Load simulator'}</button>
        <a className="text-button reference-link" href={reference} target="_blank" rel="noreferrer">Open in a new tab</a>
      </div>
    </div>
    <div id="reference-frame" hidden={!open}>
      {open && <iframe src={reference} title="One UI Web OS reference simulator"
        sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"/>}
    </div>
  </section>;
}
