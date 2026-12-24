import { useEffect, useState, type FormEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/features/auth/AuthContext';

const LOCKOUT_KEY = 'bmt_staff_auth_guard';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_SECONDS = 60;

interface GuardState {
  attempts: number;
  lockedUntil: number;
}

function readGuard(): GuardState {
  try {
    const raw = window.sessionStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { attempts: 0, lockedUntil: 0 };
    return JSON.parse(raw) as GuardState;
  } catch {
    return { attempts: 0, lockedUntil: 0 };
  }
}

function writeGuard(state: GuardState) {
  try {
    window.sessionStorage.setItem(LOCKOUT_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function AdminLoginPage() {
  const { session, profile, isConfigured, signIn, sendPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lockRemaining, setLockRemaining] = useState(() => {
    const g = readGuard();
    return Math.max(0, Math.ceil((g.lockedUntil - Date.now()) / 1000));
  });

  useEffect(() => {
    if (lockRemaining <= 0) return;
    const id = window.setInterval(() => {
      const g = readGuard();
      const left = Math.max(0, Math.ceil((g.lockedUntil - Date.now()) / 1000));
      setLockRemaining(left);
      if (left <= 0) {
        writeGuard({ attempts: 0, lockedUntil: 0 });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [lockRemaining]);

  if (session && profile?.is_active) {
    return <Navigate to="/matata" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (lockRemaining > 0) return;

    setError(null);
    setMessage(null);
    setSubmitting(true);

    if (!isConfigured) {
      setError('Authentication service is currently unavailable. Please try again shortly.');
      setSubmitting(false);
      return;
    }

    if (mode === 'login') {
      const res = await signIn(email.trim(), password);
      if (res.error) {
        const g = readGuard();
        const nextAttempts = g.attempts + 1;
        if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
          const lockedUntil = Date.now() + LOCKOUT_SECONDS * 1000;
          writeGuard({ attempts: nextAttempts, lockedUntil });
          setLockRemaining(LOCKOUT_SECONDS);
          setError(`Too many failed attempts. Please wait ${LOCKOUT_SECONDS} seconds before trying again.`);
        } else {
          writeGuard({ attempts: nextAttempts, lockedUntil: 0 });
          // Generic message prevents account enumeration
          setError('Invalid email or password.');
        }
      } else {
        writeGuard({ attempts: 0, lockedUntil: 0 });
      }
    } else {
      await sendPasswordReset(email.trim());
      setMessage('If an active staff account matches that email, a password reset link has been sent.');
    }

    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-forest-950 flex flex-col justify-center items-center p-6">
      <Helmet>
        <title>Staff Sign In | Bunda Missionary Tours</title>
        <meta name="robots" content="noindex, nofollow, noarchive" />
      </Helmet>

      <div className="w-full max-w-md bg-ivory-50 border border-ivory-300 p-8 sm:p-10 space-y-6 shadow-2xl">
        <div className="space-y-3 text-center">
          <div className="flex justify-center">
            <BrandLogo variant="dark" />
          </div>
          <p className="eyebrow pt-2 inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-olive-700" />
            Protected Staff Portal
          </p>
          <h1 className="font-serif text-3xl text-forest-950">
            {mode === 'login' ? 'Sign In to Dashboard' : 'Reset Staff Password'}
          </h1>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 p-3 text-xs text-destructive">
            {error}
          </div>
        )}
        {message && (
          <div className="bg-forest-50 border border-forest-200 p-3 text-xs text-forest-900">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          <div className="space-y-1.5">
            <Label htmlFor="staff-email">Staff Email</Label>
            <Input
              id="staff-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@bundamissionary.com"
            />
          </div>

          {mode === 'login' && (
            <div className="space-y-1.5">
              <Label htmlFor="staff-password">Password</Label>
              <Input
                id="staff-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={submitting || lockRemaining > 0}
          >
            <Lock className="h-4 w-4" />
            {lockRemaining > 0
              ? `Locked (${lockRemaining}s)`
              : submitting
                ? 'Verifying...'
                : mode === 'login'
                  ? 'Sign In'
                  : 'Send Reset Link'}
          </Button>
        </form>

        <div className="flex items-center justify-between pt-4 border-t border-ivory-300 text-xs">
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'reset' : 'login');
              setError(null);
              setMessage(null);
            }}
            className="text-forest-800 hover:underline"
          >
            {mode === 'login' ? 'Forgot password?' : 'Back to sign in'}
          </button>
          <Link to="/en" className="inline-flex items-center gap-1 text-charcoal-500 hover:text-forest-900">
            <ArrowLeft className="h-3.5 w-3.5" />
            Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}
