import { useEffect, useState } from 'react';
import { ArrowLeft, LockKeyhole } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user, signInWithGoogle } = useAuth();
  const requestedNext = params.get('next') || '/orders';
  const next = requestedNext.startsWith('/') && !requestedNext.startsWith('//') ? requestedNext : '/orders';
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate(next, { replace: true });
  }, [user, next, navigate]);

  if (user) return <section className="container-wide min-h-[55vh] py-16 text-center"><h1 className="text-2xl font-bold">Signed in successfully</h1><p className="mt-2 text-sm text-[#666]">Taking you back to STYLORA…</p></section>;

  async function continueWithGoogle() {
    setBusy(true);
    setError('');
    try {
      await signInWithGoogle();
      navigate(next, { replace: true });
    } catch (e) {
      if (e.code === 'auth/popup-closed-by-user') setError('Google sign-in was cancelled. Please try again.');
      else if (e.code === 'auth/unauthorized-domain') setError('This website domain is not authorized in Firebase Authentication settings.');
      else setError(e.message || 'Google sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="container-wide flex min-h-[68vh] items-center justify-center py-10">
      <div className="w-full max-w-md rounded-2xl border border-[#e7e7e7] bg-white p-5 shadow-sm sm:p-8">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#315b4c]"><ArrowLeft size={14}/> Back to shopping</Link>
        <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4f0] text-[#315b4c]"><LockKeyhole size={21}/></div>
        <p className="eyebrow mt-5 text-[#315b4c]">STYLORA account</p>
        <h1 className="mt-2 text-2xl font-bold">Welcome to STYLORA</h1>
        <p className="mt-1 text-sm leading-6 text-[#666]">Continue securely with your Google account. No separate email confirmation is needed.</p>
        <button type="button" onClick={continueWithGoogle} disabled={busy} className="mt-6 flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#ddd] bg-white text-sm font-semibold text-[#222] shadow-sm transition hover:bg-[#f8f8f8] disabled:opacity-60">
          <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.73 6C44.43 37.95 46.98 31.8 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
          {busy ? 'Connecting to Google…' : 'Continue with Google'}
        </button>
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
        <p className="mt-4 text-center text-[10px] leading-5 text-[#888]">Your Google account is used for STYLORA orders and delivery updates.</p>
      </div>
    </section>
  );
}
