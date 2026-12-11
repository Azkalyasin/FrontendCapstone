'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { ConfirmDialog } from '@/components/ui/Modal';
import { ArrowLeftIcon, LogoutIcon, MenuIcon } from '@/components/ui/Icons';
import { useAuth } from '@/hooks/useAuth';

/**
 * Kerangka halaman admin: sidebar "Admin Console", bar atas, judul halaman.
 * `back` = { href, label } untuk tautan kembali (halaman tambah/edit).
 */
export function AdminLayout({ children, title, description, action, back }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const { user, loading, logout } = useAuth({ required: true });

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <div className="flex items-center gap-3 tabular-nums text-xs uppercase tracking-[0.08em] text-muted">
          <span className="h-4 w-4 animate-spin rounded-full rounded-xl border border-line-strong border-r-transparent" aria-hidden="true" />
          Memeriksa sesi admin…
        </div>
      </div>
    );
  }

  const doLogout = async () => {
    setLoggingOut(true);
    await logout();
  };

  return (
    <div className="flex min-h-screen bg-paper text-ink">
      {mobileMenuOpen && <button type="button" aria-label="Tutup menu" onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-40 bg-ink/40 md:hidden" />}
      <AdminSidebar mobileOpen={mobileMenuOpen} onNavigate={() => setMobileMenuOpen(false)} onLogout={() => setConfirmLogout(true)} user={user} />

      <main className="min-w-0 flex-1">
        <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-paper/95 px-4 backdrop-blur sm:px-8">
          <button
            type="button"
            aria-label="Buka navigasi admin"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-white md:hidden"
          >
            <MenuIcon className="h-4 w-4" />
          </button>
          {back ? (
            <Link href={back.href} className="label-ui flex items-center gap-2 text-muted hover:text-ink">
              <ArrowLeftIcon className="h-4 w-4" /> {back.label}
            </Link>
          ) : (
            <span className="label-ui text-muted">
              Bimbel Wanda <span className="mx-1 text-line">/</span> <span className="text-ink">Panel Admin</span>
            </span>
          )}
          <Link href="/" target="_blank" className="label-ui ml-auto hidden text-muted underline-offset-4 hover:text-ink hover:underline sm:block">
            Lihat website ↗
          </Link>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-8">
          {(title || action) && (
            <div className="mb-6 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                {title && <h1 className="font-display text-3xl font-bold leading-none tracking-tight sm:text-4xl">{title}</h1>}
                {description && <p className="mt-2 text-sm text-muted">{description}</p>}
              </div>
              {action && <div className="shrink-0">{action}</div>}
            </div>
          )}
          {children}
        </div>
      </main>

      <ConfirmDialog
        isOpen={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        onConfirm={doLogout}
        loading={loggingOut}
        tone="neutral"
        icon={<LogoutIcon className="h-7 w-7" />}
        title="Konfirmasi Keluar"
        message="Apakah Anda yakin ingin keluar dari sistem? Anda perlu login kembali untuk mengelola data."
        confirmLabel="Ya, Keluar →"
      />
    </div>
  );
}
