'use client';

import { useMemo, useState } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import AchievementCard from '@/components/public/AchievementCard';
import AchievementDetail from '@/components/public/AchievementDetail';
import { SearchIcon } from '@/components/ui/Icons';
import { Pagination } from '@/components/ui/Table';
import { useAchievements } from '@/hooks/usePublicData';

const PER_PAGE = 6;

export default function AchievementPage() {
  const { data, loading, error } = useAchievements();
  const [kategori, setKategori] = useState('Semua');
  const [cari, setCari] = useState('');
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState(null);

  const kategoriList = useMemo(() => ['Semua', ...new Set(data.map((a) => a.kategori).filter(Boolean))], [data]);
  const hasil = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return data.filter(
      (a) => (kategori === 'Semua' || a.kategori === kategori) && (!q || `${a.judulAchievement} ${a.deskripsi}`.toLowerCase().includes(q)),
    );
  }, [cari, data, kategori]);
  const totalPages = Math.max(1, Math.ceil(hasil.length / PER_PAGE));
  const halaman = Math.min(page, totalPages);
  const tampil = hasil.slice((halaman - 1) * PER_PAGE, halaman * PER_PAGE);

  return (
    <PublicLayout>
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:py-16">
          <p className="label-ui text-muted">Achievement</p>
          <h1 className="mt-2 font-display text-5xl font-bold leading-none tracking-tight sm:text-7xl">
            Prestasi Siswa
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-2">Pencapaian peserta Bimbel Wanda di bidang akademik maupun non-akademik.</p>

          <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
              {kategoriList.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={kategori === k}
                  onClick={() => {
                    setKategori(k);
                    setPage(1);
                  }}
                  className="h-10 rounded-full border border-line-strong bg-white px-4 text-sm font-semibold text-ink-2 transition-colors duration-150 hover:border-ink-2 hover:text-ink aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
                >
                  {k}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Cari achievement</span>
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={cari}
                onChange={(e) => {
                  setCari(e.target.value);
                  setPage(1);
                }}
                placeholder="Cari prestasi…"
                className="h-10 w-full rounded-xl border border-line-strong bg-white pl-9 pr-3 text-sm focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
              />
            </label>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-16">
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-96 animate-pulse rounded-xl border border-line bg-white" />)}
          </div>
        )}
        {!loading && error && <p className="rounded-xl border border-danger bg-white p-6 text-sm text-danger">{error}</p>}
        {!loading && !error && hasil.length === 0 && (
          <p className="rounded-xl border border-dashed border-line-strong bg-white p-12 text-center text-sm text-muted">Tidak ada achievement yang cocok.</p>
        )}
        {!loading && !error && hasil.length > 0 && (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {tampil.map((a) => <AchievementCard key={a.id} item={a} onDetail={setDetail} />)}
            </div>
            {totalPages > 1 && <Pagination page={halaman} totalPages={totalPages} total={hasil.length} pageSize={PER_PAGE} onChange={setPage} />}
          </>
        )}
      </section>

      <AchievementDetail item={detail} onClose={() => setDetail(null)} />
    </PublicLayout>
  );
}
