'use client';

import { createClient } from '@supabase/supabase-js';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Action } from './ui';

const serviceUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const googleEnabled = process.env.NEXT_PUBLIC_CONCEPT_GOOGLE_SIGN_IN === 'true';
let accountClient: SupabaseClient | undefined;

function getAccountClient() {
  if (!serviceUrl || !publishableKey?.startsWith('sb_publishable_')) return undefined;
  const url = new URL(serviceUrl);
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.protocol !== 'https:' && !(loopback && url.protocol === 'http:')) return undefined;
  accountClient ??= createClient(url.origin, publishableKey, {
    auth: {flowType:'pkce', detectSessionInUrl:true},
  });
  return accountClient;
}

type Mode = 'sign-in' | 'sign-up';
type Feedback = {kind:'error' | 'status'; message:string};

export function ConceptAccount() {
  const [client, setClient] = useState<SupabaseClient>();
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [mode, setMode] = useState<Mode>('sign-in');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>();

  useEffect(() => {
    let authClient: SupabaseClient | undefined;
    try {
      authClient = getAccountClient();
    } catch {
      setFeedback({kind:'error', message:'The account service configuration is invalid.'});
    }
    setClient(authClient);
    if (!authClient) {
      setReady(true);
      return;
    }

    if (new URLSearchParams(window.location.search).has('error')) {
      setFeedback({kind:'error', message:'The sign-in link could not be completed. Please try again.'});
      window.history.replaceState(window.history.state, '', window.location.pathname);
    }
    const {data:{subscription}} = authClient.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setReady(true);
    });
    return () => subscription.unsubscribe();
  }, []);

  const signingUp = mode === 'sign-up';

  function switchMode(next: Mode) {
    setMode(next);
    setFeedback(undefined);
  }

  async function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client || busy) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const email = String(fields.get('email') ?? '').trim();
    const password = String(fields.get('password') ?? '');
    setFeedback(undefined);
    setBusy(true);

    try {
      if (signingUp) {
        const {data, error} = await client.auth.signUp({
          email, password, options:{emailRedirectTo:new URL('/account/', window.location.origin).href},
        });
        if (error) throw error;
        if (!data.session) {
          setFeedback({kind:'status', message:'Check your inbox for the confirmation link, then return here to sign in.'});
        }
      } else {
        const {error} = await client.auth.signInWithPassword({email, password});
        if (error) throw error;
      }
      form.reset();
    } catch {
      setFeedback({kind:'error', message:signingUp
        ? 'We couldn’t create the account. Check your email and password and try again.'
        : 'We couldn’t sign you in. Check your credentials and confirm your email if you just signed up.'});
    } finally {
      setBusy(false);
    }
  }

  async function signInWithGoogle() {
    if (!client || !googleEnabled || busy) return;
    setBusy(true);
    setFeedback(undefined);
    try {
      const {error} = await client.auth.signInWithOAuth({
        provider:'google',
        options:{redirectTo:new URL('/account/', window.location.origin).href},
      });
      if (error) throw error;
    } catch {
      setFeedback({kind:'error', message:'Google sign-in couldn’t start. Please try again.'});
      setBusy(false);
    }
  }

  async function signOut() {
    if (!client || busy) return;
    setBusy(true);
    setFeedback(undefined);
    try {
      const {error} = await client.auth.signOut({scope:'local'});
      if (error) throw error;
      setFeedback({kind:'status', message:'You’re signed out.'});
    } catch {
      setFeedback({kind:'error', message:'We couldn’t sign you out. Please try again.'});
    } finally {
      setBusy(false);
    }
  }

  return <div className="account-card">
    {!ready && <p role="status">Checking account access…</p>}
    {ready && !client && <>
      <h2>Account setup pending</h2>
      <p>Email sign-up and Google sign-in will be available once the account service is configured.</p>
      <Action to="studio">Continue to Design Studio</Action>
    </>}
    {ready && client && session && <>
      <h2>You’re signed in</h2>
      <p>{session.user.email}</p>
      <div className="action-row">
        <Action to="studio" primary>Open Design Studio</Action>
        <button className="button secondary" disabled={busy} onClick={signOut}>Sign out</button>
      </div>
    </>}
    {ready && client && !session && <>
      <div className="options" role="group" aria-label="Account action">
        <button className="option" aria-pressed={!signingUp} disabled={busy} onClick={() => switchMode('sign-in')}>Sign in</button>
        <button className="option" aria-pressed={signingUp} disabled={busy} onClick={() => switchMode('sign-up')}>Create account</button>
      </div>
      <form className="account-form" onSubmit={submitEmail} key={mode}>
        <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254}/></label>
        <label>Project password<input type="password" name="password" autoComplete={signingUp ? 'new-password' : 'current-password'}
          minLength={signingUp ? 12 : undefined} maxLength={72} required/></label>
        {signingUp && <p>Use at least 12 characters and a password unique to this project.</p>}
        <button className="button primary" disabled={busy}>{signingUp ? 'Create account with email' : 'Sign in with email'}</button>
      </form>
      <button className="button secondary" disabled={!googleEnabled || busy} onClick={signInWithGoogle}>Continue with Google</button>
      {!googleEnabled && <p>Google sign-in is awaiting provider setup.</p>}
    </>}
    {ready && !session && <p className="account-note">Samsung Account sign-in is unavailable for this independent project.</p>}
    {feedback && <p className="account-feedback" role={feedback.kind === 'error' ? 'alert' : 'status'}>{feedback.message}</p>}
  </div>;
}
