import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';

const ERROR_MESSAGES = {
  'auth/invalid-credential': 'Incorrect email or password. Please try again.',
  'auth/wrong-password': 'Incorrect email or password. Please try again.',
  'auth/user-not-found': 'No account was found with that email.',
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in instead.',
  'auth/weak-password': 'Password must be at least 6 characters long.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'Network error. Please check your connection and try again.',
  'auth/user-disabled': 'This account has been disabled.',
};

function getFriendlyError(error) {
  return (
    ERROR_MESSAGES[error?.code] ||
    'Unable to complete authentication. Please check your details and try again.'
  );
}

function AuthScreen() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isSignup = mode === 'signup';

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      if (isSignup) {
        await signup(trimmedEmail, password);
      } else {
        await login(trimmedEmail, password);
      }
    } catch (err) {
      setError(getFriendlyError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1
            className="text-gradient"
            style={{ fontSize: '3rem', marginBottom: '0.35rem', fontWeight: '900' }}
          >
            SalesPulse
          </h1>
          <p
            style={{
              color: 'var(--color-text-dim)',
              fontSize: '0.95rem',
              letterSpacing: '0.1rem',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            Precision Outbound Strategy
          </p>
        </header>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.5rem',
              marginBottom: '1.5rem',
              padding: '0.25rem',
              background: 'rgba(0, 0, 0, 0.25)',
              borderRadius: '12px',
              border: '1px solid var(--color-border)',
            }}
          >
            <button
              type="button"
              onClick={() => switchMode('login')}
              style={{
                background: !isSignup ? 'var(--color-primary)' : 'transparent',
                color: !isSignup ? 'white' : 'var(--color-text-dim)',
                border: 'none',
                borderRadius: '9px',
                padding: '0.6rem 1rem',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: !isSignup ? '0 0 15px var(--color-primary-glow)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              style={{
                background: isSignup ? 'var(--color-primary)' : 'transparent',
                color: isSignup ? 'white' : 'var(--color-text-dim)',
                border: 'none',
                borderRadius: '9px',
                padding: '0.6rem 1rem',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: isSignup ? '0 0 15px var(--color-primary-glow)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              Sign up
            </button>
          </div>

          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
            {isSignup ? 'Create your account' : 'Welcome back'}
          </h2>
          <p style={{ color: 'var(--color-text-dim)', marginTop: 0, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            {isSignup
              ? 'Sign up with your email and password to access SalesPulse.'
              : 'Log in to access your SalesPulse workspace.'}
          </p>

          {error && (
            <div
              role="alert"
              style={{
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.45)',
                color: '#fca5a5',
                borderRadius: '10px',
                padding: '0.75rem 1rem',
                fontSize: '0.9rem',
                marginBottom: '1.25rem',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div>
              <label
                htmlFor="auth-email"
                style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.9rem' }}
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@company.com"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.9rem' }}
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                className="input-field"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder={isSignup ? 'At least 6 characters' : 'Enter your password'}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                required
              />
            </div>

            <button
              type="submit"
              className="glow-button"
              disabled={submitting}
              style={{
                marginTop: '0.35rem',
                opacity: submitting ? 0.7 : 1,
                cursor: submitting ? 'not-allowed' : 'pointer',
              }}
            >
              {submitting
                ? isSignup
                  ? 'Creating account...'
                  : 'Logging in...'
                : isSignup
                  ? 'Sign up'
                  : 'Log in'}
            </button>
          </form>

          <p
            style={{
              marginTop: '1.25rem',
              marginBottom: 0,
              textAlign: 'center',
              color: 'var(--color-text-dim)',
              fontSize: '0.88rem',
            }}
          >
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => switchMode(isSignup ? 'login' : 'signup')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--color-accent)',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: 'inherit',
              }}
            >
              {isSignup ? 'Log in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthScreen;

