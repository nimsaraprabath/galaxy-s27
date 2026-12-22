import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Navigation } from '../components/navigation';
import { Mark } from '../components/ui';
import { pageName, path } from '../catalog';
import { pageMetadata, siteUrl, siteDescription } from '../metadata';
import './globals.css';
import './vision.css';
import './flagship.css';
import './heritage.css';
import './interiors.css';
import './finder.css';
import './explorer.css';
import './premium.css';
import './labs.css';
import './workspace.css';
import './signature.css';
import './product-premium.css';

export const metadata: Metadata = {
  ...pageMetadata('home', siteDescription),
  title: { default: 'Galaxy S27 Series — Independent Launch Concept', template: '%s | Galaxy S27 Concept' },
  metadataBase: siteUrl,
  icons: '/icon.svg',
};

export default function Layout({children}: {children: ReactNode}) {
  return <html lang="en"><body>
    <Navigation/>
    <main id="content" tabIndex={-1}>{children}</main>
    <footer><div className="shell">
      <div className="footer-top premium-footer">
        <div className="premium-footer-brand"><Link href="/" aria-label="Samsung concept home"><Mark/></Link><p>Galaxy S27 Series<br/>Independent launch concept.</p></div>
        <nav aria-label="Footer navigation">
          {[
            ['Devices', ['series','find-your-galaxy','galaxy-advisor','compare','studio']],
            ['Discover', ['camera','galaxy-ai','one-ui','galaxy-heritage']],
            ['Explore', ['launch','gallery','galaxy-labs','faq','directory']],
          ].map(([heading,pages]) => <div key={String(heading)}><h2>{heading}</h2>{(pages as string[]).map(page => <Link key={page} href={path(page)} prefetch={false}>{pageName(page)}</Link>)}</div>)}
          <div><h2>Account</h2><Link href="/account/">Concept account</Link><Link href="/my-galaxy/">My Galaxy</Link><Link href="/security/">Privacy & security</Link><a href="#content">Back to top ↑</a></div>
        </nav>
      </div>
      <p className="legal">Independent competition concept. Galaxy and Samsung are trademarks of Samsung Electronics. Devices, specifications, renders and One UI 9.6 experiences are illustrative.</p>
    </div></footer>
  </body></html>;
}
