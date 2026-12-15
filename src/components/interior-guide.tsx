import Link from 'next/link';
import { pageName, path } from '../catalog';
import { deviceGuides, featureGuides } from '../content-guides';

export function PageJump({items}: {items: readonly (readonly [string, string])[]}) {
  return <nav className="shell page-jump" aria-label="On this page">
    {items.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
  </nav>;
}

export function InteriorGuide({slug, device = false}: {slug: string; device?: boolean}) {
  const guide = (device ? deviceGuides : featureGuides)[slug];
  if (!guide) return null;

  return <section className="shell interior-guide" id="field-guide" aria-labelledby="field-guide-title">
    <h2 id="field-guide-title">{guide.title}</h2>
    <div className="interior-guide-entries">
      {guide.entries.map(entry => <article key={entry.title}>
        <h3>{entry.title}</h3>
        <p>{entry.copy}</p>
        {entry.page && <Link href={path(entry.page)}>{pageName(entry.page)}</Link>}
      </article>)}
    </div>
  </section>;
}
