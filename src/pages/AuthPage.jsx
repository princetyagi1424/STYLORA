import { useEffect, useState } from 'react';
import { ArrowLeft, LockKeyhole, ShieldCheck, PackageCheck, Headphones, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user, signInWithGoogle } = useAuth();
  const requestedNext = params.get('next') || '/account';
  const next = requestedNext.startsWith('/') && !requestedNext.startsWith('//') ? requestedNext : '/orders';
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { if (user) navigate(next, { replace: true }); }, [user, next, navigate]);
  if (user) return <section className="container-wide grid min-h-[65vh] place-items-center py-16"><div className="text-center"><CheckCircle2 size={38} className="mx-auto text-[#875d57]"/><h1 className="mt-4 text-2xl font-bold">You’re signed in</h1><p className="mt-2 text-sm text-[#82766e]">Opening your STYLORA account…</p></div></section>;

  async function continueWithGoogle() {
    setBusy(true); setError('');
    try { await signInWithGoogle(); navigate(next, { replace: true }); }
    catch (e) {
      if (e.code === 'auth/popup-closed-by-user') setError('Google sign-in was cancelled. You can try again whenever you are ready.');
      else if (e.code === 'auth/unauthorized-domain') setError('This website address is not yet allowed by Firebase. Add the current domain under Firebase Authentication → Settings → Authorized domains.');
      else if (e.code === 'auth/popup-blocked') setError('Your browser blocked the sign-in window. Allow pop-ups for this website and try again.');
      else setError(e.message || 'We could not sign you in. Please try again.');
    } finally { setBusy(false); }
  }

  return (
    <section className="min-h-[calc(100svh-150px)] bg-[#fbf8f4] py-7 sm:py-12">
      <div className="container-wide">
        <Link to="/" className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-[#875d57] hover:bg-white"><ArrowLeft size={16}/> Back to shopping</Link>
        <div className="mx-auto mt-5 grid max-w-[960px] overflow-hidden rounded-2xl border border-[#e5ebe6] bg-white shadow-[0_18px_60px_rgba(27,51,36,.08)] md:grid-cols-[.92fr_1.08fr]">
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#493b36] p-9 text-white md:flex">
            <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full border border-white/10"/><div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10"/>
            <div className="relative">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white/12"><ShoppingBag size={22}/></span><div><strong className="block text-xl tracking-tight">STYLORA</strong><span className="text-[10px] tracking-[.16em] text-white/65">SHOP SMART. SPEND LESS.</span></div></div>
              <p className="mt-16 text-xs font-bold uppercase tracking-[.18em] text-[#c8ddce]">A simpler way to shop</p>
              <h1 className="mt-3 max-w-sm text-4xl font-bold leading-[1.12] tracking-tight">Your shopping, all in one place.</h1>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">Sign in once to place orders and keep track of every delivery update.</p>
            </div>
            <div className="relative space-y-4">
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10"><PackageCheck size={17}/></span><span className="text-sm text-white/90">Order updates in one account</span></div>
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10"><ShieldCheck size={17}/></span><span className="text-sm text-white/90">Secure Google sign-in</span></div>
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10"><Headphones size={17}/></span><span className="text-sm text-white/90">Help when you need it</span></div>
            </div>
          </aside>
          <div className="flex min-w-0 flex-col justify-center p-5 sm:p-9 md:p-11">
            <div className="mx-auto w-full max-w-[420px]">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f4eae5] text-[#875d57]"><LockKeyhole size={22}/></div>
              <p className="eyebrow mt-6">STYLORA account</p>
              <h2 className="mt-2 text-[28px] font-bold leading-tight tracking-tight sm:text-[32px]">Welcome back</h2>
              <p className="mt-2 text-sm leading-6 text-[#82766e]">Continue with your Google account to access your cart, orders and delivery updates.</p>
              <button type="button" onClick={continueWithGoogle} disabled={busy} className="mt-7 flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl border border-[#dce3de] bg-white px-4 text-sm font-bold text-[#242a26] shadow-sm transition hover:border-[#aebfb3] hover:bg-[#fbfdfb] disabled:cursor-wait disabled:opacity-60">
                <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5 shrink-0"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.73 6C44.43 37.95 46.98 31.8 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
                {busy ? 'Connecting securely…' : 'Continue with Google'}
              </button>
              {error && <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-xs leading-5 text-red-800"><strong className="mb-1 block">Sign-in could not start</strong>{error}</div>}
              <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#f6f8f6] p-4"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#875d57]"/><p className="text-[11px] leading-5 text-[#82766e]">STYLORA uses your Google account to identify your orders and share delivery updates. Your password is handled by Google, not stored by STYLORA.</p></div>
              <p className="mt-6 text-center text-[11px] leading-5 text-[#89918b]">By continuing, you agree to STYLORA’s <Link to="/terms" className="font-semibold text-[#875d57] underline underline-offset-2">Terms</Link> and <Link to="/privacy" className="font-semibold text-[#875d57] underline underline-offset-2">Privacy Policy</Link>.</p>
              <p className="mt-5 text-center text-xs text-[#929a94]">New to STYLORA? Your account is created securely when you continue with Google.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
