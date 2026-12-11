'use client';

/* eslint-disable @next/next/no-img-element -- pratinjau foto dari data URL */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button, buttonClass } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Field';
import { ImageIcon, SaveIcon, UploadIcon } from '@/components/ui/Icons';
import { Alert } from '@/components/ui/Misc';
import { createAchievement, getAchievementById, updateAchievement } from '@/services/achievementService';

const KOSONG = { judulAchievement: '', kategori: '', deskripsi: '', tanggalRaih: '', foto: '' };
export const KATEGORI = ['Akademik', 'Non-Akademik', 'Olahraga', 'Seni & Bahasa', 'Lainnya'];

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Foto tidak dapat dibaca. Coba pilih file lain.'));
    reader.readAsDataURL(file);
  });
}

/** Form tambah/edit achievement (wireframe 6 & 7). */
export function AchievementForm({ achievementId }) {
  const router = useRouter();
  const fileRef = useRef(null);
  const isEdit = Boolean(achievementId);
  const [form, setForm] = useState(KOSONG);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [notFound, setNotFound] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    getAchievementById(achievementId)
      .then((a) => setForm({ judulAchievement: a.judulAchievement, kategori: a.kategori || '', deskripsi: a.deskripsi || '', tanggalRaih: a.tanggalRaih || '', foto: a.foto || '' }))
      .catch((e) => (e.status === 404 ? setNotFound(true) : setServerError(e.message)))
      .finally(() => setLoading(false));
  }, [achievementId, isEdit]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const pilihFoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return setErrors((er) => ({ ...er, foto: 'Pilih foto JPG, PNG, atau WebP.' }));
    if (file.size > 1024 * 1024) return setErrors((er) => ({ ...er, foto: 'Ukuran foto maksimal 1 MB.' }));
    try {
      const foto = await fileToDataUrl(file);
      setForm((f) => ({ ...f, foto }));
      setErrors((er) => ({ ...er, foto: undefined }));
    } catch (err) {
      setErrors((er) => ({ ...er, foto: err.message }));
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setServerError('');
    const v = {};
    if (!form.judulAchievement.trim()) v.judulAchievement = 'Judul achievement wajib diisi.';
    if (!form.kategori) v.kategori = 'Pilih kategori.';
    setErrors(v);
    if (Object.keys(v).length) return;

    setSaving(true);
    const data = { ...form, judulAchievement: form.judulAchievement.trim(), deskripsi: form.deskripsi.trim() };
    try {
      if (isEdit) await updateAchievement(achievementId, data);
      else await createAchievement(data);
      router.push(`/admin/achievement?pesan=${isEdit ? 'diperbarui' : 'ditambahkan'}`);
    } catch (err) {
      setServerError(err.message || 'Gagal menyimpan achievement.');
      setSaving(false);
    }
  };

  const back = { href: '/admin/achievement', label: 'Kembali ke kelola achievement' };

  if (notFound) {
    return (
      <AdminLayout title="Achievement tidak ditemukan" back={back}>
        <p className="text-sm text-muted">Data mungkin sudah dihapus.</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={isEdit ? 'Edit Achievement' : 'Tambah Achievement Baru'} description="Lengkapi detail pencapaian siswa yang akan tampil di website." back={back}>
      <form onSubmit={submit} noValidate className="max-w-3xl rounded-xl border border-line-strong bg-white p-6 sm:p-8">
        {loading ? (
          <div className="space-y-5">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-16 animate-pulse bg-paper-2" />)}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {serverError && <Alert className="sm:col-span-2">{serverError}</Alert>}

            <div className="sm:col-span-2">
              <p className="label-ui mb-1.5">Foto achievement</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-line-strong bg-paper sm:w-56">
                  {form.foto ? <img src={form.foto} alt="Pratinjau foto" className="h-full w-full object-cover" /> : <ImageIcon className="h-8 w-8 text-muted" />}
                </div>
                <div>
                  <p className="text-sm text-ink-2">Foto pendukung (sertifikat, foto penyerahan, dll.). Format JPG, PNG, atau WebP, maksimal 1 MB.</p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" onClick={() => fileRef.current?.click()}>
                      <UploadIcon className="h-4 w-4" /> {form.foto ? 'Ganti Foto' : 'Unggah Foto'}
                    </Button>
                    {form.foto && (
                      <Button size="sm" variant="outline" onClick={() => setForm((f) => ({ ...f, foto: '' }))}>
                        Hapus
                      </Button>
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pilihFoto} tabIndex={-1} aria-label="Pilih foto achievement" />
                  {errors.foto && <p className="mt-2 text-xs font-medium text-danger" role="alert">{errors.foto}</p>}
                </div>
              </div>
            </div>

            <Input id="judulAchievement" label="Judul achievement" required placeholder="Contoh: Juara 1 Olimpiade Matematika" value={form.judulAchievement} onChange={set('judulAchievement')} error={errors.judulAchievement} maxLength={200} />
            <Select id="kategori" label="Kategori" required placeholder="Pilih kategori" options={KATEGORI.map((k) => ({ value: k, label: k }))} value={form.kategori} onChange={set('kategori')} error={errors.kategori} />
            <Textarea id="deskripsi" label="Deskripsi" className="sm:col-span-2" rows={4} placeholder="Contoh: Diraih oleh Andi Wijaya pada lomba tingkat kota…" value={form.deskripsi} onChange={set('deskripsi')} maxLength={1500} hint="Tuliskan juga nama siswa yang meraih prestasi." />
            <Input id="tanggalRaih" label="Tanggal pencapaian" type="date" value={form.tanggalRaih} onChange={set('tanggalRaih')} />

            <div className="flex justify-end gap-2 border-t border-line pt-5 sm:col-span-2">
              <Link href="/admin/achievement" className={buttonClass({ variant: 'outline' })}>Batal</Link>
              <Button type="submit" loading={saving}>
                <SaveIcon className="h-4 w-4" /> Simpan Achievement
              </Button>
            </div>
          </div>
        )}
      </form>
    </AdminLayout>
  );
}
