'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await api.login(email, password);
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      router.push('/');
    } catch { setError('Invalid credentials'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] -mt-14 -ml-0 md:-ml-[260px]">
      <div className="w-full max-w-sm bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-8">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">T</div>
          <h1 className="text-xl font-bold">Tubod Municipality Agriculture</h1>
          <p className="text-sm text-[var(--muted-foreground)]">Sign in to continue</p>
        </div>
        {error && <p className="text-sm text-[var(--destructive)] text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-xs font-semibold text-[var(--muted-foreground)] mb-1">Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-3 py-2 text-sm border border-[var(--border)] rounded-xl bg-[var(--background)] outline-none focus:border-[var(--primary)]" /></div>
          <div><label className="block text-xs font-semibold text-[var(--muted-foreground)] mb-1">Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-3 py-2 text-sm border border-[var(--border)] rounded-xl bg-[var(--background)] outline-none focus:border-[var(--primary)]" /></div>
          <button type="submit" disabled={loading} className="w-full py-2 bg-[var(--primary)] text-white rounded-xl font-semibold text-sm hover:opacity-90 disabled:opacity-50">{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
      </div>
    </div>
  );
}