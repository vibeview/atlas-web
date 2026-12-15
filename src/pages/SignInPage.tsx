import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Field } from '../components/Field';
import { verifyDemoCode } from '../lib/totp';
import { checkCredentials, type Account } from '../state/accounts';
import { useAuth } from '../state/auth';

function safeNext(value: string | null): string {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : '/';
}

export function SignInPage() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [pending, setPending] = useState<Account | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (user && !pending) return <Navigate to={next} replace />;

  function finish(account: Account) {
    signIn({ email: account.email, name: account.name });
    navigate(next, { replace: true });
  }

  async function submitPassword(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setBusy(true);
    const account = await checkCredentials(email, password);
    setBusy(false);
    if (!account) {
      setError('That email and password don’t match an account.');
      return;
    }
    if (account.twoFactor) {
      setPending(account);
      return;
    }
    finish(account);
  }

  function submitCode(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const value = code.replace(/\s/g, '');
    if (!/^\d{6}$/.test(value)) {
      setError('Enter the 6-digit code from your authenticator app.');
      return;
    }
    if (!pending || !verifyDemoCode(value)) {
      setError('That code isn’t right. Codes change every 30 seconds; try the current one.');
      return;
    }
    finish(pending);
  }

  if (pending) {
    return (
      <div className="container section auth-card">
        <h1>Two-step verification</h1>
        <p className="muted">Enter the 6-digit code from your authenticator app for {pending.email}.</p>
        <form onSubmit={submitCode} noValidate data-testid="totp-form">
          <Field
            id="totp-code"
            label="Authenticator code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={7}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            data-testid="totp-code"
            autoFocus
          />
          {error && (
            <p className="form-error" role="alert" data-testid="sign-in-error">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-primary btn-block" data-testid="totp-submit">
            Verify
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-block"
            onClick={() => {
              setPending(null);
              setCode('');
              setError(null);
            }}
            data-testid="totp-back"
          >
            Use a different account
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container section auth-card">
      <h1>Sign in</h1>
      <form onSubmit={submitPassword} noValidate data-testid="sign-in-form">
        <Field id="sign-in-email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="sign-in-email" />
        <Field
          id="sign-in-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          data-testid="sign-in-password"
        />
        {error && (
          <p className="form-error" role="alert" data-testid="sign-in-error">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary btn-block" disabled={busy} data-testid="sign-in-submit">
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      <p className="muted center-text">
        New to Atlas?{' '}
        <Link to={`/sign-up${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`} data-testid="sign-in-to-sign-up">
          Create an account
        </Link>
      </p>
    </div>
  );
}
