import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Navigation } from '../components/navigation';
import { Mark } from '../components/ui';
import { pageName, path } from '../catalog';
import './globals.css';
import './vision.css';
import './flagship.css';
import './heritage.css';
import './interiors.css';
import './finder.css';

export const metadata: Metadata = {
  title: { default: 'Samsung Galaxy S27 Series — Launch Concept', template: '%s | Samsung Galaxy S27 Concept' },
  description: 'An independent launch concept for the Galaxy S27 series, a slim Galaxy S27 Edge and One UI 9.6.',
  icons: '/icon.svg',
  openGraph: { type: 'website', title: 'Samsung Galaxy S27 Series — Launch Concept', description: 'An independent concept for the next Galaxy flagship.' },
};

export default function Layout({children}: {children: ReactNode}) {
  return <html lang="en"><body>
    <Navigation/>
    <main id="content" tabIndex={-1}>{children}</main>
    <footer><div className="shell"><div className="footer-top"><Link href="/" aria-label="Samsung concept home"><Mark/></Link><nav aria-label="Footer navigation">{['series','launch','studio','faq','directory'].map(page => <Link key={page} href={path(page)}>{pageName(page)}</Link>)}<Link href="/account/">Account</Link></nav></div><p className="legal">Independent competition concept. Galaxy and Samsung are trademarks of Samsung Electronics. Devices, specifications, renders and One UI 9.6 experiences are illustrative.</p></div></footer>
  </body></html>;
}
