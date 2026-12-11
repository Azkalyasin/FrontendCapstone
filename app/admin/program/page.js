'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ButtonLink, IconButton } from '@/components/ui/Button';
import { EditIcon, PlusIcon, SearchIcon, TrashIcon } from '@/components/ui/Icons';
import { ConfirmDialog } from '@/components/ui/Modal';
import { Alert, Tag } from '@/components/ui/Misc';
import { Pagination, Table } from '@/components/ui/Table';
import { useFlash } from '@/hooks/useFlash';
import { formatRupiah, ringkas } from '@/lib/format';
import { deleteProgram, getAllPrograms } from '@/services/programService';
import { warnaJenjang } from '@/lib/jenjang';

const PER_PAGE = 10;

export default function AdminProgramPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [flash, setFlash] = useFlash('Program');
  const [cari, setCari] = useState('');
  const [page, setPage] = useState(1);
  const [hapus, setHapus] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const muat = useCallback(() => {
    getAllPrograms()
      .then((list) => {
        setPrograms(list);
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
    return q ? programs.filter((p) => `${p.namaProgram} ${p.deskripsi} ${p.jenjang}`.toLowerCase().includes(q)) : programs;
  }, [cari, programs]);
  const totalPages = Math.max(1, Math.ceil(hasil.length / PER_PAGE));
  const halaman = Math.min(page, totalPages);

  const konfirmasiHapus = async () => {
    setDeleting(true);
    try {
      await deleteProgram(hapus.id);
      setFlash(`Program "${hapus.namaProgram}" berhasil dihapus.`);
      setHapus(null);
      muat();
    } catch (e) {
      setError(e.message);
      setHapus(null);
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { header: 'No', className: 'w-12 tabular-nums text-muted', render: (_, i) => (halaman - 1) * PER_PAGE + i + 1 },
    { header: 'Nama Program', className: 'font-semibold', render: (p) => p.namaProgram },
    { header: 'Deskripsi', className: 'max-w-xs text-ink-2', render: (p) => ringkas(p.deskripsi, 70) || '–' },
    { header: 'Jenjang', render: (p) => <Tag tone="plain" className={warnaJenjang(p.jenjang).pil}>{p.jenjang}</Tag> },
    { header: 'Biaya', className: 'whitespace-nowrap tabular-nums', render: (p) => formatRupiah(p.biaya) },
    { header: 'Jadwal', className: 'text-ink-2', render: (p) => p.jadwal || '–' },
    {
      header: 'Aksi',
      headClassName: 'text-right',
      className: 'text-right',
      render: (p) => (
        <div className="flex justify-end gap-1.5">
          <Link href={`/admin/program/edit/${p.id}`} aria-label={`Edit ${p.namaProgram}`} title="Edit" className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-white transition-colors hover:bg-ink hover:text-white">
            <EditIcon className="h-4 w-4" />
          </Link>
          <IconButton label={`Hapus ${p.namaProgram}`} tone="danger" onClick={() => setHapus(p)}>
            <TrashIcon className="h-4 w-4" />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout
      title="Kelola Program Belajar"
      description="Program yang tampil di halaman Program & Jadwal website."
      action={
        <ButtonLink href="/admin/program/tambah">
          <PlusIcon className="h-4 w-4" /> Tambah Program
        </ButtonLink>
      }
    >
      {flash && <Alert tone="success" className="mb-4">{flash}</Alert>}
      {error && <Alert className="mb-4">{error}</Alert>}

      <label className="relative mb-4 block max-w-sm">
        <span className="sr-only">Cari program</span>
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={cari}
          onChange={(e) => {
            setCari(e.target.value);
            setPage(1);
          }}
          placeholder="Cari nama program…"
          className="h-10 w-full rounded-xl border border-line-strong bg-white pl-9 pr-3 text-sm focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </label>

      <Table
        columns={columns}
        data={hasil.slice((halaman - 1) * PER_PAGE, halaman * PER_PAGE)}
        loading={loading}
        caption="Daftar program belajar"
        empty={cari ? 'Tidak ada program yang cocok.' : 'Belum ada program. Klik "Tambah Program" untuk menambahkan.'}
      />
      <Pagination page={halaman} totalPages={totalPages} total={hasil.length} pageSize={PER_PAGE} onChange={setPage} />

      <ConfirmDialog
        isOpen={Boolean(hapus)}
        onClose={() => setHapus(null)}
        onConfirm={konfirmasiHapus}
        loading={deleting}
        title="Hapus Program"
        message={hapus ? `Program "${hapus.namaProgram}" akan dihapus permanen. Data pendaftar yang memilih program ini tetap tersimpan.` : ''}
        confirmLabel="Hapus Program"
      />
    </AdminLayout>
  );
}
