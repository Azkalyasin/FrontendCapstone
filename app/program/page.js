'use client';

import { useEffect, useMemo, useState } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import ProgramTable from '@/components/public/ProgramTable';
import { ButtonLink } from '@/components/ui/Button';
import { ArrowRightIcon, CalendarIcon, ClockIcon } from '@/components/ui/Icons';
import { Modal } from '@/components/ui/Modal';
import { usePrograms } from '@/hooks/usePublicData';
import { formatRupiah, ringkas } from '@/lib/format';
import { warnaJenjang } from '@/lib/jenjang';

const FILTER = ['Semua', 'SD', 'SMP', 'SMA'];

export default function ProgramPage() {
  const { data: programs, loading, error } = usePrograms();
  const [jenjang, setJenjang] = useState('Semua');
  const [detail, setDetail] = useState(null);

  // Filter awal dari tautan "Detail Program" di beranda (?jenjang=SD).
  useEffect(() => {
    const awal = new URLSearchParams(window.location.search).get('jenjang');
    if (awal && FILTER.includes(awal)) setJenjang(awal); // eslint-disable-line react-hooks/set-state-in-effect -- sinkron dari URL sekali saat mount
  }, []);

  const tampil = useMemo(() => (jenjang === 'Semua' ? programs : programs.filter((p) => p.jenjang === jenjang)), [jenjang, programs]);

  const pilih = (j) => {
    setJenjang(j);
    const url = j === 'Semua' ? '/program' : `/program?jenjang=${j}`;
    window.history.replaceState(null, '', url);
  };

  return (
    <PublicLayout>
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-8 lg:pt-20">
        <h1 className="inline-block border-b-[3px] border-sun pb-2 font-display text-4xl font-bold leading-none tracking-tight sm:text-6xl">
          Program Belajar &amp; Jadwal
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-2">
          Temukan program bimbingan belajar yang sesuai dengan tingkat pendidikan. Setiap program bisa diikuti sebagai kelas
          <strong> Private</strong> atau <strong>Reguler</strong>, dipilih saat mendaftar.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter jenjang">
          {FILTER.map((j) => {
            const w = warnaJenjang(j);
            return (
              <button
                key={j}
                type="button"
                onClick={() => pilih(j)}
                aria-pressed={jenjang === j}
                className={`group/chip inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white px-4 text-sm font-semibold text-ink-2 transition-colors duration-150 hover:border-ink-2 hover:text-ink ${w.aktif}`}
              >
                {j !== 'Semua' && <span className={`h-2.5 w-2.5 rounded-full ring-2 ring-white/0 group-aria-pressed/chip:bg-white ${w.titik}`} aria-hidden="true" />}
                {j === 'Semua' ? 'Semua jenjang' : `Tingkat ${j}`}
              </button>
            );
          })}
          <span className="ml-auto tabular-nums text-sm text-muted">{loading ? 'Memuat…' : `${tampil.length} program`}</span>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading &&
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-xl border border-line bg-white" />
            ))}
          {!loading && error && <p className="col-span-full rounded-xl border border-danger bg-white p-6 text-sm text-danger">{error}</p>}
          {!loading && !error && tampil.length === 0 && (
            <p className="col-span-full rounded-xl border border-dashed border-line-strong bg-white p-10 text-center text-sm text-muted">Belum ada program untuk jenjang ini.</p>
          )}
          {!loading &&
            tampil.map((p) => {
              const w = warnaJenjang(p.jenjang);
              return (
              <article key={p.id} className={`group flex flex-col overflow-hidden rounded-xl border border-t-[6px] border-line-strong bg-white transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-print ${w.atas}`}>
                <div className={`flex h-32 items-end justify-between gap-3 border-b border-line p-4 ${w.latar}`}>
                  <span className={`font-display text-6xl font-bold leading-none ${w.teks}`}>{p.jenjang}</span>
                  <span className="rounded-full bg-sun px-3 py-1 text-sm font-bold tabular-nums text-ink">
                    {formatRupiah(p.biaya)}<span className="font-medium text-sun-ink">/bulan</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-2xl font-bold leading-tight">{p.namaProgram}</h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-ink-2">{ringkas(p.deskripsi, 140) || 'Hubungi admin untuk informasi lengkap.'}</p>
                  {p.jadwal && (
                    <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-sm">
                      <ClockIcon className="mt-0.5 h-4 w-4 shrink-0" /> {p.jadwal}
                    </p>
                  )}
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => setDetail(p)} className="h-10 rounded-xl border border-line-strong bg-white text-sm font-semibold transition-colors hover:bg-paper-2">
                      Lihat Detail
                    </button>
                    <ButtonLink href={`/daftar?program=${p.id}`}>Daftar</ButtonLink>
                  </div>
                </div>
              </article>
              );
            })}
        </div>
      </section>

      <section id="jadwal" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-20 pt-10 sm:px-8">
        <h2 className="flex items-center gap-3 font-display text-3xl font-bold tracking-tight">
          <CalendarIcon className="h-7 w-7" /> Jadwal &amp; Biaya
        </h2>
        <div className="mt-6">
          <ProgramTable programs={programs} loading={loading} error={error} />
        </div>
        <div className="mt-6 flex justify-end">
          <ButtonLink href="/daftar" size="lg">
            Daftar Sekarang <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>

      <Modal
        isOpen={Boolean(detail)}
        onClose={() => setDetail(null)}
        title="Detail Program"
        footer={detail && <ButtonLink href={`/daftar?program=${detail.id}`}>Daftar Program Ini</ButtonLink>}
      >
        {detail && (
          <div>
            <span className={`label-ui inline-flex rounded-full border px-2.5 py-0.5 ${warnaJenjang(detail.jenjang).pil}`}>Tingkat {detail.jenjang}</span>
            <h3 className="mt-3 font-display text-3xl font-bold leading-tight">{detail.namaProgram}</h3>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-ink-2">{detail.deskripsi || 'Belum ada deskripsi.'}</p>
            <dl className="mt-5 grid grid-cols-2 rounded-xl border border-line-strong">
              <div className="p-4">
                <dt className="label-ui text-xs text-muted">Jadwal</dt>
                <dd className="mt-1 text-sm font-semibold">{detail.jadwal || '–'}</dd>
              </div>
              <div className="border-l border-line p-4">
                <dt className="label-ui text-xs text-muted">Biaya / bulan</dt>
                <dd className="mt-1 tabular-nums text-sm font-semibold">{formatRupiah(detail.biaya)}</dd>
              </div>
            </dl>
          </div>
        )}
      </Modal>
    </PublicLayout>
  );
}
