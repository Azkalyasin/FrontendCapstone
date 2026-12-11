'use client';

/* eslint-disable @next/next/no-img-element -- foto dinamis */
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ButtonLink, IconButton } from '@/components/ui/Button';
import { EditIcon, PlusIcon, SearchIcon, TrashIcon, TrophyIcon } from '@/components/ui/Icons';
import { ConfirmDialog } from '@/components/ui/Modal';
import { Alert } from '@/components/ui/Misc';
import { Pagination } from '@/components/ui/Table';
import { useFlash } from '@/hooks/useFlash';
import { formatTanggal, ringkas } from '@/lib/format';
import { deleteAchievement, getAllAchievements } from '@/services/achievementService';

const PER_PAGE = 9;

export default function AdminAchievementPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [flash, setFlash] = useFlash('Achievement');
  const [cari, setCari] = useState('');
  const [page, setPage] = useState(1);
  const [hapus, setHapus] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const muat = useCallback(() => {
    getAllAchievements()
      .then((list) => {
        setItems(list);
        setError('');
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    muat();
  }, [muat]);

  const hasil = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return q ? items.filter((a) => `${a.judulAchievement} ${a.deskripsi} ${a.kategori}`.toLowerCase().includes(q)) : items;
  }, [cari, items]);
  const totalPages = Math.max(1, Math.ceil(hasil.length / PER_PAGE));
  const halaman = Math.min(page, totalPages);

  const konfirmasiHapus = async () => {
    setDeleting(true);
    try {
      await deleteAchievement(hapus.id);
      setFlash(`Achievement "${hapus.judulAchievement}" berhasil dihapus.`);
      setHapus(null);
      muat();
    } catch (e) {
      setError(e.message);
      setHapus(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Kelola Achievement"
      description="Prestasi siswa yang tampil di halaman Achievement website."
      action={
        <ButtonLink href="/admin/achievement/tambah">
          <PlusIcon className="h-4 w-4" /> Tambah Achievement
        </ButtonLink>
      }
    >
      {flash && <Alert tone="success" className="mb-4">{flash}</Alert>}
      {error && <Alert className="mb-4">{error}</Alert>}

      <label className="relative mb-5 block max-w-sm">
        <span className="sr-only">Cari achievement</span>
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={cari}
          onChange={(e) => {
            setCari(e.target.value);
            setPage(1);
          }}
          placeholder="Cari judul atau kategori…"
          className="h-10 w-full rounded-xl border border-line-strong bg-white pl-9 pr-3 text-sm focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </label>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-80 animate-pulse rounded-xl border border-line bg-white" />)}
        </div>
      ) : hasil.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong bg-white p-12 text-center">
          <TrophyIcon className="mx-auto h-8 w-8 text-muted" />
          <p className="mt-3 text-sm text-muted">{cari ? 'Tidak ada achievement yang cocok.' : 'Belum ada achievement.'}</p>
          {!cari && <Link href="/admin/achievement/tambah" className="label-ui mt-4 inline-block border-b border-line">Tambah achievement pertama →</Link>}
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hasil.slice((halaman - 1) * PER_PAGE, halaman * PER_PAGE).map((a) => (
              <article key={a.id} className="flex flex-col rounded-xl border border-line-strong bg-white">
                <div className="relative aspect-[16/10] border-b border-line">
                  {a.foto ? (
                    <img src={a.foto} alt="" className="h-full w-full object-cover" loading="lazy" />
                  ) : (
                    <div className="bg-soft flex h-full items-center justify-center bg-paper"><TrophyIcon className="h-8 w-8" /></div>
                  )}
                  <span className="label-ui absolute left-2 top-2 rounded-lg border border-line-strong bg-white px-1.5 py-0.5 text-xs">{a.kategori}</span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h2 className="font-display text-lg font-bold leading-tight">{a.judulAchievement}</h2>
                  <p className="mt-1.5 flex-1 text-sm leading-6 text-ink-2">{ringkas(a.deskripsi, 90) || '–'}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-dashed border-line-strong pt-3">
                    <span className="tabular-nums text-xs text-muted">{formatTanggal(a.tanggalRaih)}</span>
                    <div className="flex gap-1.5">
                      <Link href={`/admin/achievement/edit/${a.id}`} aria-label={`Edit ${a.judulAchievement}`} title="Edit" className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-white transition-colors hover:bg-ink hover:text-white">
                        <EditIcon className="h-4 w-4" />
                      </Link>
                      <IconButton label={`Hapus ${a.judulAchievement}`} tone="danger" onClick={() => setHapus(a)}>
                        <TrashIcon className="h-4 w-4" />
                      </IconButton>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Pagination page={halaman} totalPages={totalPages} total={hasil.length} pageSize={PER_PAGE} onChange={setPage} />
        </>
      )}

      <ConfirmDialog
        isOpen={Boolean(hapus)}
        onClose={() => setHapus(null)}
        onConfirm={konfirmasiHapus}
        loading={deleting}
        title="Konfirmasi Hapus Achievement"
        message="Apakah Anda yakin ingin menghapus data achievement ini? Tindakan ini tidak dapat dibatalkan dan data akan dihapus permanen dari sistem."
        confirmLabel="Hapus Achievement"
      />
    </AdminLayout>
  );
}
