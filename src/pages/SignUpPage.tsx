import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Field } from '../components/Field';
import { createAccount, emailTaken } from '../state/accounts';
import { useAuth } from '../state/auth';

interface Errors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
  terms?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(name: string, email: string, password: string, confirm: string, terms: boolean): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address, like name@example.com.';
  else if (emailTaken(email)) errors.email = 'An account with this email already exists. Sign in instead.';
  if (password.length < 8) errors.password = 'Use at least 8 characters.';
  else if (!/\d/.test(password) || !/[A-Za-z]/.test(password)) errors.password = 'Use at least one letter and one number.';
  if (confirm !== password) errors.confirm = 'The passwords don’t match.';
  if (!terms) errors.terms = 'Accept the terms to continue.';
  return errors;
}

export function SignUpPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const nextParam = params.get('next');
  const next = nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//') ? nextParam : '/';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const found = validate(name, email, password, confirm, terms);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setBusy(true);
    const account = await createAccount(name, email, password);
    setBusy(false);
    if (!account) {
      setErrors({ email: 'We could not create an account with this email. Check it and try again.' });
      return;
    }
    signIn({ email: account.email, name: account.name });
    navigate(next, { replace: true });
  }

  return (
    <div className="container section auth-card">
      <h1>Create an account</h1>
      <form onSubmit={submit} noValidate data-testid="sign-up-form">
        <Field id="sign-up-name" label="Full name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} data-testid="sign-up-name" />
        <Field id="sign-up-email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} data-testid="sign-up-email" />
        <Field
          id="sign-up-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters, with a letter and a number."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          data-testid="sign-up-password"
        />
        <Field
          id="sign-up-confirm"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirm}
          data-testid="sign-up-confirm"
        />
        <div className="field checkbox">
          <input id="sign-up-terms" type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} aria-invalid={errors.terms ? true : undefined} aria-describedby={errors.terms ? 'sign-up-terms-error' : undefined} data-testid="sign-up-terms" />
          <label htmlFor="sign-up-terms">I accept the terms of this demo site</label>
        </div>
        {errors.terms && (
          <p id="sign-up-terms-error" className="field-error" data-testid="sign-up-terms-error">
            {errors.terms}
          </p>
        )}
        <button type="submit" className="btn btn-primary btn-block" disabled={busy} data-testid="sign-up-submit">
          {busy ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="muted center-text">
        Already have an account?{' '}
        <Link to="/sign-in" data-testid="sign-up-to-sign-in">
          Sign in
        </Link>
      </p>
    </div>
  );
}
