import { useEffect, useState } from 'react';
import { ArrowLeft, LockKeyhole, Mail } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user, signIn } = useAuth();
  const requestedNext = params.get('next') || '/orders';
  const next = requestedNext.startsWith('/') && !requestedNext.startsWith('//') ? requestedNext : '/orders';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate(next, { replace: true });
  }, [user, next, navigate]);

  if (user) return <section className="container-wide min-h-[55vh] py-16 text-center"><h1 className="text-2xl font-bold">Signed in successfully</h1><p className="mt-2 text-sm text-[#666]">Taking you back to STYLORA…</p></section>;

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await signIn(email.trim(), password);
      navigate(next, { replace: true });
    } catch (e) {
      setError(e.code === 'auth/invalid-credential' || e.code === 'auth/user-not-found' || e.code === 'auth/wrong-password'
        ? 'Invalid email or password. Please try again.'
        : e.message || 'Sign in failed. Please try again.');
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
        <h1 className="mt-2 text-2xl font-bold">Welcome back</h1>
        <p className="mt-1 text-sm leading-6 text-[#666]">Sign in with your registered email and password to place orders and track deliveries.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-xs font-semibold text-[#555]"><span className="inline-flex items-center gap-1"><Mail size={13}/> Email address</span><input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm outline-none focus:border-[#315b4c]" placeholder="you@example.com"/></label>
          <label className="block text-xs font-semibold text-[#555]"><span className="inline-flex items-center gap-1"><LockKeyhole size={13}/> Password</span><input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm outline-none focus:border-[#315b4c]" placeholder="Your password"/></label>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
          <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy?'Signing in…':'Sign In'}</button>
        </form>
        <p className="mt-4 text-center text-[10px] leading-5 text-[#888]">Customer account access is managed by STYLORA.</p>
      </div>
    </section>
  );
}