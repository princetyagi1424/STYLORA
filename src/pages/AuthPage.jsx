import { useEffect, useState } from 'react';
import { ArrowLeft, LockKeyhole, Mail } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user, signIn, signUp, signInWithGoogle } = useAuth();
  const requestedNext = params.get('next') || '/orders';
  const next = requestedNext.startsWith('/') && !requestedNext.startsWith('//') ? requestedNext : '/orders';
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate(next, { replace: true });
  }, [user, next, navigate]);

  if (user) {
    return <section className="container-wide min-h-[55vh] py-16 text-center"><h1 className="text-2xl font-bold">Signed in successfully</h1><p className="mt-2 text-sm text-[#666]">Taking you back to your STYLORA order…</p></section>;
  }

  async function continueWithGoogle() {
    setGoogleBusy(true);
    setError('');
    setMessage('');
    try {
      const redirectTo = new URL('/account?next=' + encodeURIComponent(next), window.location.origin).toString();
      await signInWithGoogle(redirectTo);
    } catch (e) {
      setError(e.message || 'Google sign-in could not be started. Check the Google provider setup in Supabase.');
      setGoogleBusy(false);
    }
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'login') {
        await signIn(email.trim(), password);
        navigate(next, { replace: true });
      } else {
        const result = await signUp(name.trim(), email.trim(), password, phone.trim());
        if (result.session) {
          navigate(next, { replace: true });
        } else {
          setMessage('Account created. Please check your email to confirm your address, then sign in.');
          setMode('login');
        }
      }
    } catch (e) {
      setError(e.message || 'We could not complete that request.');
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
        <h1 className="mt-2 text-2xl font-bold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
        <p className="mt-1 text-sm leading-6 text-[#666]">{mode === 'login' ? 'Sign in to place orders and track deliveries.' : 'Create an account to save your orders and delivery details.'}</p>

        <div className="mt-5 grid grid-cols-2 rounded-lg bg-[#f4f5f4] p-1 text-xs font-semibold">
          <button onClick={()=>{setMode('login');setError('');setMessage('');}} className={'rounded-md py-2 '+(mode==='login'?'bg-white text-[#315b4c] shadow-sm':'text-[#777]')}>Sign in</button>
          <button onClick={()=>{setMode('signup');setError('');setMessage('');}} className={'rounded-md py-2 '+(mode==='signup'?'bg-white text-[#315b4c] shadow-sm':'text-[#777]')}>Create account</button>
        </div>

        <button type="button" onClick={continueWithGoogle} disabled={googleBusy || busy} className="mt-5 flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-[#dcdcdc] bg-white text-sm font-bold text-[#292929] shadow-sm transition hover:bg-[#fafafa] disabled:cursor-wait disabled:opacity-60">
          <span className="grid h-6 w-6 place-items-center rounded-full border border-[#eee] text-base font-bold text-[#4285f4]">G</span>
          {googleBusy ? 'Connecting to Google…' : 'Continue with Google'}
        </button>
        <div className="my-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-[#999]"><span className="h-px flex-1 bg-[#eee]"/><span>or use email</span><span className="h-px flex-1 bg-[#eee]"/></div>
        <form onSubmit={submit} className="space-y-3">
          {mode==='signup' && <>
            <label className="block text-xs font-semibold text-[#555]">Full name<input required value={name} onChange={e=>setName(e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm outline-none focus:border-[#315b4c]" placeholder="Your name"/></label>
            <label className="block text-xs font-semibold text-[#555]">Phone number<input required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,'').slice(0,10))} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm outline-none focus:border-[#315b4c]" placeholder="10-digit mobile number"/></label>
          </>}
          <label className="block text-xs font-semibold text-[#555]"><span className="inline-flex items-center gap-1"><Mail size={13}/> Email address</span><input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm outline-none focus:border-[#315b4c]" placeholder="you@example.com"/></label>
          <label className="block text-xs font-semibold text-[#555]"><span className="inline-flex items-center gap-1"><LockKeyhole size={13}/> Password</span><input required type="password" minLength={8} autoComplete={mode==='login'?'current-password':'new-password'} value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm outline-none focus:border-[#315b4c]" placeholder="At least 8 characters"/></label>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-[#edf4f0] p-3 text-xs text-[#315b4c]">{message}</p>}
          <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy?'Please wait…':mode==='login'?'Sign in':'Create account'}</button>
        </form>
        <p className="mt-4 text-center text-[10px] leading-5 text-[#888]">Your account is used for your STYLORA orders and delivery updates.</p>
      </div>
    </section>
  );
}
