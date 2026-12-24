import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/features/auth/AuthContext';

export function AdminLoginPage() {
  const { session, profile, isConfigured, signIn, sendPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (session && profile?.is_active) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);

    if (mode === 'login') {
      const res = await signIn(email, password);
      if (res.error) setError(res.error);
    } else {
      const res = await sendPasswordReset(email);
      if (res.error) setError(res.error);
      else setMessage('If an active staff account exists for that email, a reset link has been sent.');
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-forest-950 flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-md bg-ivory-50 border border-ivory-300 p-8 sm:p-10 space-y-6 shadow-2xl">
        <div className="space-y-3 text-center">
          <div className="flex justify-center">
            <BrandLogo variant="dark" />
          </div>
          <p className="eyebrow pt-2">Staff Administration</p>
          <h1 className="font-serif text-3xl text-forest-950">
            {mode === 'login' ? 'Sign In to Dashboard' : 'Reset Staff Password'}
          </h1>
        </div>

        {!isConfigured && (
          <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-300 p-3.5 text-xs text-amber-950">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
            <div>
              <strong>Supabase Not Configured:</strong> Configure{' '}
              <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in{' '}
              <code>.env.local</code>, apply migrations in <code>supabase/migrations/</code>, and
              create a staff profile in <code>public.profiles</code> to enable live sign-in.
            </div>
          </div>
        )}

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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="admin-email">Staff Email</Label>
            <Input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="staff@bundamissionarytours.com"
            />
          </div>

          {mode === 'login' && (
            <div className="space-y-1.5">
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting}>
            <Lock className="h-4 w-4" />
            {submitting
              ? 'Please wait...'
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
