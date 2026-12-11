'use client';

import { useCallback, useEffect, useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { IconButton } from '@/components/ui/Button';
import { EyeIcon, SearchIcon, TrashIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { ConfirmDialog, Modal } from '@/components/ui/Modal';
import { Alert, Tag } from '@/components/ui/Misc';
import { Pagination, Table } from '@/components/ui/Table';
import { formatTanggal } from '@/lib/format';
import { whatsappLink } from '@/lib/site-config';
import { deletePendaftar, getPendaftar, updateStatusPendaftar } from '@/services/pendaftarService';
import { getAllPrograms } from '@/services/programService';

const PER_PAGE = 10;
const STATUS = ['Baru', 'Aktif', 'Selesai'];
const STATUS_TONE = { Baru: 'accent', Aktif: 'solid', Selesai: 'muted' };
const filterClass = 'h-10 rounded-xl border border-line-strong bg-white px-3 text-sm focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15';

export default function AdminPendaftarPage() {
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ totalData: 0, totalPages: 1 });
  const [programs, setPrograms] = useState([]);
  const [error, setError] = useState('');
  const [flash, setFlash] = useState('');
  const [cari, setCari] = useState('');
  const [cariAktif, setCariAktif] = useState('');
  const [jenisKelas, setJenisKelas] = useState('');
  const [idProgram, setIdProgram] = useState('');
  const [status, setStatus] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState(null);
  const [hapus, setHapus] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getAllPrograms().then(setPrograms).catch(() => {});
  }, []);

  // Tunda pencarian 350 ms agar tidak memanggil API setiap ketikan.
  useEffect(() => {
    const t = setTimeout(() => {
      setCariAktif(cari.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [cari]);

  // Data dimuat ulang setiap kunci (halaman/filter/reload) berubah; "loading" = data belum untuk kunci ini.
  const [reload, setReload] = useState(0);
  const key = JSON.stringify({ page, cariAktif, jenisKelas, idProgram, status, reload });
  const [loadedKey, setLoadedKey] = useState('');
  const loading = loadedKey !== key;
  const muat = useCallback(() => setReload((n) => n + 1), []);

  useEffect(() => {
    let active = true;
    getPendaftar({ page, limit: PER_PAGE, search: cariAktif, jenisKelas, idProgram, status })
      .then((res) => {
        if (!active) return;
        setRows(res.pendaftar);
        setMeta(res.pagination);
        setError('');
      })
      .catch((e) => active && setError(e.message))
      .finally(() => active && setLoadedKey(key));
    return () => {
      active = false;
    };
  }, [key, page, cariAktif, jenisKelas, idProgram, status]);

  const ubahStatus = async (baru) => {
    if (!detail || baru === detail.status) return;
    setSavingStatus(true);
    try {
      const updated = await updateStatusPendaftar(detail.id, baru);
      setDetail(updated);
      setFlash(`Status pendaftar "${updated.namaLengkap}" diubah menjadi ${updated.status}.`);
      setError('');
      muat();
    } catch (e) {
      setError(e.message);
    } finally {
      setSavingStatus(false);
    }
  };

  const konfirmasiHapus = async () => {
    setDeleting(true);
    try {
      await deletePendaftar(hapus.id);
      setFlash(`Data pendaftar "${hapus.namaLengkap}" berhasil dihapus.`);
      setHapus(null);
      setDetail(null);
      if (rows.length === 1 && page > 1) setPage(page - 1);
      else muat();
    } catch (e) {
      setError(e.message);
      setHapus(null);
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { header: 'No', className: 'w-12 tabular-nums text-muted', render: (_, i) => (page - 1) * PER_PAGE + i + 1 },
    { header: 'Nama Siswa', className: 'font-semibold', render: (r) => r.namaLengkap },
    { header: 'Jenis Kelamin', className: 'text-ink-2', render: (r) => r.jenisKelamin || '–' },
    { header: 'Asal Sekolah', className: 'text-ink-2', render: (r) => r.asalSekolah || '–' },
    { header: 'Program', render: (r) => (r.namaProgram ? <span>{r.namaProgram}</span> : <span className="text-muted">(program dihapus)</span>) },
    { header: 'Kelas', render: (r) => <Tag tone={r.jenisKelas === 'Private' ? 'accent' : 'outline'}>{r.jenisKelas}</Tag> },
    { header: 'Status', render: (r) => <Tag tone={STATUS_TONE[r.status] || 'outline'}>{r.status}</Tag> },
    { header: 'Tanggal Daftar', className: 'whitespace-nowrap tabular-nums text-xs', render: (r) => formatTanggal(r.createdAt) },
    {
      header: 'Aksi',
      headClassName: 'text-right',
      className: 'text-right',
      render: (r) => (
        <div className="flex justify-end gap-1.5">
          <IconButton label={`Lihat detail ${r.namaLengkap}`} onClick={() => setDetail(r)}>
            <EyeIcon className="h-4 w-4" />
          </IconButton>
          <IconButton label={`Hapus ${r.namaLengkap}`} tone="danger" onClick={() => setHapus(r)}>
            <TrashIcon className="h-4 w-4" />
          </IconButton>
        </div>
      ),
    },
  ];

  const adaFilter = cariAktif || jenisKelas || idProgram || status;

  return (
    <AdminLayout title="Kelola Data Pendaftar" description="Data calon peserta yang mendaftar melalui formulir online.">
      {flash && <Alert tone="success" className="mb-4">{flash}</Alert>}
      {error && <Alert className="mb-4">{error}</Alert>}

      <div className="mb-4 flex flex-col gap-2 lg:flex-row">
        <label className="relative block flex-1">
          <span className="sr-only">Cari nama siswa</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input type="search" value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari nama siswa, sekolah, atau no. HP…" className={`${filterClass} w-full pl-9`} />
        </label>
        <select aria-label="Filter program" value={idProgram} onChange={(e) => { setIdProgram(e.target.value); setPage(1); }} className={`${filterClass} lg:w-56`}>
          <option value="">Semua program</option>
          {programs.map((p) => <option key={p.id} value={p.id}>{p.namaProgram}</option>)}
        </select>
        <select aria-label="Filter jenis kelas" value={jenisKelas} onChange={(e) => { setJenisKelas(e.target.value); setPage(1); }} className={`${filterClass} lg:w-44`}>
          <option value="">Semua kelas</option>
          <option value="Private">Private</option>
          <option value="Reguler">Reguler</option>
        </select>
        <select aria-label="Filter status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className={`${filterClass} lg:w-40`}>
          <option value="">Semua status</option>
          {STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <Table
        columns={columns}
        data={rows}
        loading={loading}
        caption="Daftar pendaftar"
        empty={adaFilter ? 'Tidak ada pendaftar yang cocok dengan pencarian/filter.' : 'Belum ada pendaftar.'}
      />
      <Pagination page={page} totalPages={meta.totalPages} total={meta.totalData} pageSize={PER_PAGE} onChange={setPage} />

      <Modal
        isOpen={Boolean(detail)}
        onClose={() => setDetail(null)}
        title="Detail Pendaftar"
        footer={
          detail && (
            <>
              <a
                href={whatsappLink(`Halo ${detail.namaLengkap}, kami dari Bimbel Wanda ingin mengonfirmasi pendaftaran program ${detail.namaProgram || ''}.`, detail.noTelepon)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                <WhatsAppIcon className="h-4 w-4" /> Hubungi via WA
              </a>
              <button type="button" onClick={() => setHapus(detail)} className="inline-flex h-10 items-center gap-2 rounded-lg border text-sm font-semibold border-line-strong bg-white px-4 hover:border-danger hover:bg-danger hover:text-white">
                <TrashIcon className="h-4 w-4" /> Hapus
              </button>
            </>
          )
        }
      >
        {detail && (
          <dl className="grid grid-cols-1 rounded-xl border border-line-strong sm:grid-cols-2">
            {[
              ['Nama lengkap', detail.namaLengkap],
              ['Jenis kelamin', detail.jenisKelamin],
              ['Asal sekolah', detail.asalSekolah],
              ['Kelas', detail.kelas],
              ['Program', detail.namaProgram ? `${detail.namaProgram} (${detail.jenjang})` : '(program dihapus)'],
              ['Jenis kelas', detail.jenisKelas],
              ['No. HP / WA', detail.noTelepon],
              ['Email', detail.email],
              ['Tanggal daftar', formatTanggal(detail.createdAt)],
              ['Alamat', detail.alamat],
            ].map(([k, v], i) => {
              const lebar = k === 'Tanggal daftar' || k === 'Alamat'; // satu baris penuh di layar lebar
              return (
              <div key={k} className={`border-line p-3 ${i > 0 ? 'border-t' : ''} ${i === 1 ? 'sm:border-t-0' : ''} ${!lebar && i % 2 === 1 ? 'sm:border-l' : ''} ${lebar ? 'sm:col-span-2' : ''}`}>
                <dt className="label-ui text-xs text-muted">{k}</dt>
                <dd className="mt-1 break-words text-sm font-medium">{v || '–'}</dd>
              </div>
              );
            })}
          </dl>
        )}
        {detail && (
          <label className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-line-strong p-3">
            <span className="label-ui text-xs text-muted">Status pendaftar</span>
            <select
              aria-label="Ubah status pendaftar"
              value={detail.status}
              disabled={savingStatus}
              onChange={(e) => ubahStatus(e.target.value)}
              className={`${filterClass} ml-auto w-40 disabled:opacity-60`}
            >
              {STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {savingStatus && <span className="text-xs text-muted" role="status">Menyimpan…</span>}
          </label>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(hapus)}
        onClose={() => setHapus(null)}
        onConfirm={konfirmasiHapus}
        loading={deleting}
        title="Hapus Data Pendaftar"
        message={hapus ? `Data pendaftar "${hapus.namaLengkap}" akan dihapus permanen dan tidak dapat dikembalikan.` : ''}
        confirmLabel="Hapus Data"
      />
    </AdminLayout>
  );
}
