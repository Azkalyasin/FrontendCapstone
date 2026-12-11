'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ArrowRightIcon, BookIcon, PlusIcon, TrophyIcon, UsersIcon } from '@/components/ui/Icons';
import { Alert, Tag } from '@/components/ui/Misc';
import { formatTanggal } from '@/lib/format';
import { getStats } from '@/services/authService';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getStats().then(setStats).catch((e) => setError(e.message));
  }, []);

  const total = stats?.totalPeserta ?? 0;
  const persenPrivate = total ? Math.round((stats.pesertaPrivate / total) * 100) : 0;
  const angka = (v) => (stats ? v : '…');

  return (
    <AdminLayout title="Dashboard" description="Ringkasan data Bimbel Wanda.">
      {error && <Alert className="mb-6">{error}</Alert>}

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Total peserta — fitur utama dashboard (lihatTotalPeserta) */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-[#1e3a8a] p-6 text-white shadow-print sm:p-8">
          <div className="flex items-start justify-between">
            <p className="label-ui text-white/75">Total Peserta</p>
            <UsersIcon className="h-6 w-6 text-white/80" />
          </div>
          <p className="mt-4 font-display text-8xl font-bold leading-none sm:text-9xl">{angka(total)}</p>
          <p className="mt-2 text-sm text-white/75">peserta terdaftar melalui pendaftaran online</p>

          <div className="mt-8">
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/20" aria-hidden="true">
              <div className="h-full rounded-full bg-white transition-[width] duration-500" style={{ width: `${persenPrivate}%` }} />
            </div>
            <div className="mt-3 flex justify-between tabular-nums text-xs">
              <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />Private: <strong>{angka(stats?.pesertaPrivate)}</strong></span>
              <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full border border-white/70" aria-hidden="true" />Reguler: <strong>{angka(stats?.pesertaReguler)}</strong></span>
            </div>
          </div>
        </section>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {[
            { label: 'Program Belajar', nilai: stats?.totalProgram, Icon: BookIcon, href: '/admin/program', tambah: '/admin/program/tambah' },
            { label: 'Achievement', nilai: stats?.totalAchievement, Icon: TrophyIcon, href: '/admin/achievement', tambah: '/admin/achievement/tambah' },
          ].map(({ label, nilai, Icon, href, tambah }) => (
            <section key={label} className="flex flex-col rounded-xl border border-line-strong bg-white p-5">
              <div className="flex items-start justify-between">
                <p className="label-ui text-muted">{label}</p>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-3 font-display text-6xl font-bold leading-none">{angka(nilai)}</p>
              <div className="mt-4 flex gap-4 border-t border-line pt-3">
                <Link href={href} className="label-ui flex items-center gap-1 text-[11px] hover:underline">Kelola <ArrowRightIcon className="h-3.5 w-3.5" /></Link>
                <Link href={tambah} className="label-ui flex items-center gap-1 text-[11px] hover:underline"><PlusIcon className="h-3.5 w-3.5" /> Tambah</Link>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="mt-8">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold">Pendaftar Terbaru</h2>
          <Link href="/admin/pendaftar" className="text-sm font-semibold text-brand hover:text-brand-dark">Lihat semua →</Link>
        </div>
        <div className="rounded-xl border border-line-strong bg-white">
          {!stats ? (
            <div className="space-y-3 p-5">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-10 animate-pulse bg-paper-2" />)}</div>
          ) : stats.pendaftarTerbaru.length === 0 ? (
            <p className="p-10 text-center text-sm text-muted">Belum ada pendaftar. Bagikan tautan halaman Daftar ke calon peserta.</p>
          ) : (
            <ul>
              {stats.pendaftarTerbaru.map((p, i) => (
                <li key={p.id} className={`flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5 ${i > 0 ? 'border-t border-line' : ''}`}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-strong tabular-nums text-xs font-bold uppercase">{p.namaLengkap.slice(0, 1)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{p.namaLengkap}</p>
                    <p className="truncate text-xs text-muted">{p.namaProgram || '(program dihapus)'} · {p.asalSekolah}</p>
                  </div>
                  <Tag tone={p.jenisKelas === 'Private' ? 'accent' : 'outline'}>{p.jenisKelas}</Tag>
                  <span className="w-24 text-right tabular-nums text-xs text-muted">{formatTanggal(p.createdAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </AdminLayout>
  );
}
