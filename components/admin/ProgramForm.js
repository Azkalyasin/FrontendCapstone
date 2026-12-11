'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button, buttonClass } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Field';
import { SaveIcon } from '@/components/ui/Icons';
import { Alert } from '@/components/ui/Misc';
import { maskAngka } from '@/lib/format';
import { createProgram, getProgramById, updateProgram } from '@/services/programService';

const KOSONG = { namaProgram: '', deskripsi: '', jenjang: '', biaya: '', jadwal: '' };
export const JENJANG_OPTIONS = ['SD', 'SMP', 'SMA'].map((j) => ({ value: j, label: j }));

/** Form tambah/edit program belajar (wireframe 2 & 3). */
export function ProgramForm({ programId }) {
  const router = useRouter();
  const isEdit = Boolean(programId);
  const [form, setForm] = useState(KOSONG);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [notFound, setNotFound] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    getProgramById(programId)
      .then((p) => setForm({ namaProgram: p.namaProgram, deskripsi: p.deskripsi || '', jenjang: p.jenjang, biaya: maskAngka(Math.round(Number(p.biaya) || 0)), jadwal: p.jadwal || '' }))
      .catch((e) => (e.status === 404 ? setNotFound(true) : setServerError(e.message)))
      .finally(() => setLoading(false));
  }, [isEdit, programId]);

  const set = (key) => (e) => {
    const value = key === 'biaya' ? maskAngka(e.target.value) : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setServerError('');
    const v = {};
    if (!form.namaProgram.trim()) v.namaProgram = 'Nama program wajib diisi.';
    if (!form.jenjang) v.jenjang = 'Pilih jenjang.';
    const biaya = Number(String(form.biaya).replace(/\D/g, '') || 0);
    if (!Number.isFinite(biaya) || biaya < 0) v.biaya = 'Biaya harus berupa angka.';
    setErrors(v);
    if (Object.keys(v).length) return;

    setSaving(true);
    const data = { namaProgram: form.namaProgram.trim(), deskripsi: form.deskripsi.trim(), jenjang: form.jenjang, biaya, jadwal: form.jadwal.trim() };
    try {
      if (isEdit) await updateProgram(programId, data);
      else await createProgram(data);
      router.push(`/admin/program?pesan=${isEdit ? 'diperbarui' : 'ditambahkan'}`);
    } catch (err) {
      setServerError(err.message || 'Gagal menyimpan program.');
      setSaving(false);
    }
  };

  const back = { href: '/admin/program', label: 'Kembali ke program belajar' };

  if (notFound) {
    return (
      <AdminLayout title="Program tidak ditemukan" back={back}>
        <p className="text-sm text-muted">Program mungkin sudah dihapus.</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={isEdit ? 'Edit Program Belajar' : 'Tambah Program Belajar Baru'} description="Lengkapi data program yang akan tampil di website." back={back}>
      <form onSubmit={submit} noValidate className="max-w-3xl rounded-xl border border-line-strong bg-white p-6 sm:p-8">
        {loading ? (
          <div className="space-y-5">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-16 animate-pulse bg-paper-2" />)}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {serverError && <Alert className="sm:col-span-2">{serverError}</Alert>}
            <Input id="namaProgram" label="Nama program" required className="sm:col-span-2" placeholder="Contoh: Bimbingan Belajar SMP" value={form.namaProgram} onChange={set('namaProgram')} error={errors.namaProgram} maxLength={120} />
            <Textarea id="deskripsi" label="Deskripsi" className="sm:col-span-2" rows={4} placeholder="Tuliskan deskripsi singkat mengenai program belajar ini…" value={form.deskripsi} onChange={set('deskripsi')} maxLength={1000} hint={`${form.deskripsi.length}/1000 karakter`} />
            <Select id="jenjang" label="Jenjang" required placeholder="Pilih jenjang" options={JENJANG_OPTIONS} value={form.jenjang} onChange={set('jenjang')} error={errors.jenjang} />
            <Input id="biaya" label="Biaya per bulan" prefix="Rp" inputMode="numeric" placeholder="0" value={form.biaya} onChange={set('biaya')} error={errors.biaya} hint="Angka saja, contoh 350.000" />
            <Input id="jadwal" label="Jadwal" className="sm:col-span-2" placeholder="Contoh: Senin & Rabu, 15.00–16.30 WIB" value={form.jadwal} onChange={set('jadwal')} maxLength={120} />
            <div className="flex justify-end gap-2 border-t border-line pt-5 sm:col-span-2">
              <Link href="/admin/program" className={buttonClass({ variant: 'outline' })}>Batal</Link>
              <Button type="submit" loading={saving}>
                <SaveIcon className="h-4 w-4" /> Simpan Program
              </Button>
            </div>
          </div>
        )}
      </form>
    </AdminLayout>
  );
}
