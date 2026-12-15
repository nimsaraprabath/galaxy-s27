import type { Metadata } from 'next';
import { ConceptAccount } from '../../components/concept-account';
import { Intro } from '../../components/ui';

export const metadata: Metadata = {title:'Account'};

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
