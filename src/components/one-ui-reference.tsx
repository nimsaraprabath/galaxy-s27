const reference = 'https://oneui-one.vercel.app/';

export function OneUIReference() {
  return <section id="simulator" className="shell reference-lab" aria-labelledby="reference-title">
    <div className="reference-heading">
      <h2 id="reference-title">Live simulator</h2>
      <a className="button secondary" href={reference} target="_blank" rel="noreferrer">Open in a new tab</a>
    </div>
    <iframe src={reference} title="One UI Web OS live simulator" loading="lazy"
      sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"/>
  </section>;
}
