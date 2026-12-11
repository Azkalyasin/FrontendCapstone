'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Field';
import { ArrowLeftIcon, EyeIcon, EyeOffIcon, LockIcon, LoginIcon, UserIcon } from '@/components/ui/Icons';
import { Alert } from '@/components/ui/Misc';
import { login } from '@/services/authService';
import { SITE } from '@/lib/site-config';

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '', remember: false });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Next 16 menyimpan state halaman yang ditinggalkan; saat kembali ke login (mis. setelah logout)
  // tombol tidak boleh tertahan di "Memeriksa akun…" dan password tidak boleh tetap terisi.
  useEffect(
    () => () => {
      setLoading(false);
      setForm((f) => ({ ...f, password: '' }));
    },
    [],
  );

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.username.trim() || !form.password) return setError('Username dan password harus diisi.');
    setLoading(true);
    try {
      await login(form.username.trim(), form.password, form.remember);
      const next = new URLSearchParams(window.location.search).get('next');
      router.replace(next && next.startsWith('/admin') ? next : '/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Login gagal. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand font-display text-base font-bold text-white">BW</span>
            <span className="font-display text-xl font-bold tracking-tight">{SITE.name}</span>
          </Link>
          <Link href="/" className="label-ui flex items-center gap-2 text-muted hover:text-ink">
            <ArrowLeftIcon className="h-4 w-4" /> <span className="hidden sm:inline">Kembali ke website</span>
          </Link>
        </div>
      </header>

      <main className="bg-soft flex flex-1 items-center justify-center px-4 py-12">
        <section className="w-full max-w-md rounded-xl border border-line-strong bg-white p-7 shadow-print sm:p-9">
          <div className="text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-brand-dark">
              <LockIcon className="h-6 w-6" />
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">Admin Login</h1>
            <p className="mt-1 text-sm text-muted">Khusus pengelola {SITE.name}.</p>
          </div>

          <form onSubmit={submit} className="mt-7 space-y-5" noValidate>
            {error && <Alert>{error}</Alert>}
            <Input
              id="username"
              label="Username"
              icon={<UserIcon className="h-4 w-4" />}
              placeholder="Masukkan username Anda"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              autoFocus
            />
            <Input
              id="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              icon={<LockIcon className="h-4 w-4" />}
              placeholder="Masukkan password Anda"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              autoComplete="current-password"
              trailing={
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'} className="flex h-8 w-8 items-center justify-center hover:bg-paper-2">
                  {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                </button>
              }
            />
            <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm">
              <input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} className="h-4 w-4 accent-[#111]" />
              Ingat perangkat ini
            </label>
            <Button type="submit" size="lg" className="w-full" loading={loading}>
              {loading ? 'Memeriksa akun…' : <>Login <LoginIcon className="h-4 w-4" /></>}
            </Button>
          </form>

          <p className="mt-6 border-t border-line pt-4 text-center text-xs leading-5 text-muted">Lupa password? Hubungi pengembang sistem untuk mengatur ulang akun admin.</p>
        </section>
      </main>
    </div>
  );
}
