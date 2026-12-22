import type { Metadata } from 'next';
import { ConceptAccount } from '../../components/concept-account';
import { Intro } from '../../components/ui';

export const metadata: Metadata = {
  title:'Account',
  description:'Access your independent Galaxy concept account.',
  robots:{index:false,follow:false},
  alternates:{canonical:null},
  openGraph:{title:'Concept account',description:'Access your independent Galaxy concept account.'},
  twitter:{card:'summary',title:'Concept account',description:'Access your independent Galaxy concept account.'},
};

export default function AccountPage() {
  return <>
    <Intro label="INDEPENDENT GALAXY S27 PROJECT" title="Concept account.">
      Use a project-specific email and password or continue with Google when available.
    </Intro>
    <section className="shell account-section" aria-label="Concept account access">
      <ConceptAccount/>
    </section>
  </>;
}
