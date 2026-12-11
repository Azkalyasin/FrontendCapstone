'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ChoiceGroup, Input, Select, Textarea } from '@/components/ui/Field';
import { CheckIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { Alert } from '@/components/ui/Misc';
import { usePrograms } from '@/hooks/usePublicData';
import { formatRupiah, maskTelepon } from '@/lib/format';
import { SITE, hasWhatsApp, whatsappLink } from '@/lib/site-config';
import { submitPendaftaran } from '@/services/pendaftarService';

const KOSONG = {
  namaLengkap: '',
  jenisKelamin: '',
  asalSekolah: '',
  kelas: '',
  alamat: '',
  noTelepon: '',
  email: '',
  idProgram: '',
  jenisKelas: '',
};

function validasi(f) {
  const e = {};
  if (!f.namaLengkap.trim()) e.namaLengkap = 'Nama lengkap wajib diisi.';
  if (!f.jenisKelamin) e.jenisKelamin = 'Pilih jenis kelamin.';
  if (!f.asalSekolah.trim()) e.asalSekolah = 'Asal sekolah wajib diisi.';
  if (!f.kelas.trim()) e.kelas = 'Kelas wajib diisi.';
  if (!f.noTelepon.trim()) e.noTelepon = 'Nomor HP/WhatsApp wajib diisi.';
  else if (!/^\+?[0-9\s-]{9,20}$/.test(f.noTelepon.trim())) e.noTelepon = 'Gunakan angka saja, minimal 9 digit (contoh 0812 3456 7890).';
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Format email tidak valid.';
  if (!f.idProgram) e.idProgram = 'Pilih program belajar.';
  if (!f.jenisKelas) e.jenisKelas = 'Pilih jenis kelas.';
  return e;
}

export default function DaftarPage() {
  const { data: programs, loading } = usePrograms();
  const [form, setForm] = useState(KOSONG);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [sending, setSending] = useState(false);
  const [hasil, setHasil] = useState(null);

  // Program terpilih dari tautan "Daftar" (?program=ID).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('program');
    if (id && /^\d+$/.test(id)) setForm((f) => ({ ...f, idProgram: id })); // eslint-disable-line react-hooks/set-state-in-effect -- sinkron dari URL sekali saat mount
  }, []);

  const set = (key) => (e) => {
    const raw = e && e.target ? e.target.value : e;
    const value = key === 'noTelepon' ? maskTelepon(raw) : raw;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const program = programs.find((p) => String(p.id) === String(form.idProgram));

  const submit = async (e) => {
    e.preventDefault();
    setServerError('');
    const v = validasi(form);
    setErrors(v);
    if (Object.keys(v).length) {
      document.getElementById(Object.keys(v)[0])?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await submitPendaftaran({
        ...form,
        idProgram: Number(form.idProgram),
        website: e.currentTarget.website?.value || '',
      });
      setHasil({ ...form, namaProgram: res.namaProgram || program?.namaProgram || '' });
      setForm(KOSONG);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setServerError(err.message || 'Pendaftaran gagal dikirim. Silakan coba lagi.');
    } finally {
      setSending(false);
    }
  };

  if (hasil) {
    const teks = `Halo ${SITE.name}, saya sudah mendaftar online.\nNama: ${hasil.namaLengkap}\nProgram: ${hasil.namaProgram} (${hasil.jenisKelas})\nMohon info jadwal selanjutnya. Terima kasih.`;
    return (
      <PublicLayout>
        <section className="mx-auto max-w-2xl px-4 py-16 sm:px-8 lg:py-24">
          <div className="rounded-xl border border-line-strong bg-white p-8 text-center shadow-print sm:p-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-brand-dark">
              <CheckIcon className="h-8 w-8" />
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-none">Pendaftaran Terkirim</h1>
            <p className="mx-auto mt-4 max-w-md leading-7 text-ink-2">
              Terima kasih, <strong>{hasil.namaLengkap}</strong>. Data pendaftaran untuk program <strong>{hasil.namaProgram}</strong> ({hasil.jenisKelas}) sudah kami terima. Admin akan menghubungi
              nomor <strong>{hasil.noTelepon}</strong> untuk konfirmasi.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {hasWhatsApp && (
                <a href={whatsappLink(teks)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand px-5 font-semibold text-[13px] text-white hover:bg-ink-2">
                  <WhatsAppIcon className="h-4 w-4" /> Konfirmasi via WhatsApp
                </a>
              )}
              <ButtonLink href="/" variant="outline" size="lg">Kembali ke Beranda</ButtonLink>
            </div>
            <button type="button" onClick={() => setHasil(null)} className="label-ui mt-6 text-muted underline underline-offset-4 hover:text-ink">
              Daftarkan siswa lain
            </button>
          </div>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <section className="mx-auto max-w-3xl px-4 pb-20 pt-14 sm:px-8 lg:pt-16">
        <div className="text-center">
          <p className="label-ui text-muted">Formulir</p>
          <h1 className="mt-2 font-display text-5xl font-bold leading-none tracking-tight sm:text-6xl">Pendaftaran Online</h1>
          <p className="mx-auto mt-4 max-w-lg text-ink-2">Lengkapi formulir di bawah ini untuk mendaftar program bimbingan belajar. Kolom bertanda * wajib diisi.</p>
        </div>

        <form onSubmit={submit} noValidate className="mt-10 rounded-xl border border-line-strong bg-white p-6 shadow-print sm:p-10">
          {/* Honeypot anti-bot: disembunyikan dari pengguna */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {serverError && <Alert className="mb-6">{serverError}</Alert>}

          <fieldset>
            <legend className="flex w-full items-center gap-3 border-b border-line pb-2 font-display text-2xl font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">1</span> Data Siswa
            </legend>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Input id="namaLengkap" label="Nama lengkap" required className="sm:col-span-2" placeholder="Masukkan nama lengkap siswa" value={form.namaLengkap} onChange={set('namaLengkap')} error={errors.namaLengkap} maxLength={120} autoComplete="name" />
              <ChoiceGroup
                name="jenisKelamin"
                label="Jenis kelamin"
                required
                className="sm:col-span-2"
                value={form.jenisKelamin}
                onChange={set('jenisKelamin')}
                error={errors.jenisKelamin}
                options={[{ value: 'Laki-laki', label: 'Laki-laki' }, { value: 'Perempuan', label: 'Perempuan' }]}
              />
              <Input id="asalSekolah" label="Asal sekolah" required placeholder="Contoh: SD Negeri 1" value={form.asalSekolah} onChange={set('asalSekolah')} error={errors.asalSekolah} maxLength={120} />
              <Input id="kelas" label="Kelas" required placeholder="Contoh: 5 SD / 8 SMP" value={form.kelas} onChange={set('kelas')} error={errors.kelas} maxLength={30} />
              <Textarea id="alamat" label="Alamat lengkap" className="sm:col-span-2" rows={3} placeholder="Masukkan alamat domisili" value={form.alamat} onChange={set('alamat')} maxLength={500} autoComplete="street-address" />
            </div>
          </fieldset>

          <fieldset className="mt-10">
            <legend className="flex w-full items-center gap-3 border-b border-line pb-2 font-display text-2xl font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">2</span> Kontak &amp; Program
            </legend>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Input id="noTelepon" label="No. HP / WhatsApp" required type="tel" inputMode="tel" placeholder="08xx xxxx xxxx" value={form.noTelepon} onChange={set('noTelepon')} error={errors.noTelepon} maxLength={20} autoComplete="tel" hint="Nomor orang tua/wali juga boleh." />
              <Input id="email" label="Email" type="email" placeholder="nama@email.com (opsional)" value={form.email} onChange={set('email')} error={errors.email} maxLength={120} autoComplete="email" />
              <Select
                id="idProgram"
                label="Pilih program"
                required
                className="sm:col-span-2"
                placeholder={loading ? 'Memuat program…' : '-- Pilih program belajar --'}
                value={form.idProgram}
                onChange={set('idProgram')}
                error={errors.idProgram}
                disabled={loading}
                options={programs.map((p) => ({ value: String(p.id), label: `${p.namaProgram} (${p.jenjang}) — ${formatRupiah(p.biaya)}/bulan` }))}
              />
              {program && (
                <div className="rounded-lg border border-dashed border-line-strong bg-accent-soft p-3 text-sm sm:col-span-2">
                  <span className="font-semibold">{program.namaProgram}</span>
                  {program.jadwal && <span className="text-ink-2"> · {program.jadwal}</span>}
                </div>
              )}
              <ChoiceGroup
                name="jenisKelas"
                label="Jenis kelas"
                required
                className="sm:col-span-2"
                value={form.jenisKelas}
                onChange={set('jenisKelas')}
                error={errors.jenisKelas}
                options={[
                  { value: 'Private', label: 'Private', hint: 'Belajar satu per satu dengan tutor' },
                  { value: 'Reguler', label: 'Reguler', hint: 'Belajar berkelompok' },
                ]}
              />
            </div>
          </fieldset>

          <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-w-0 flex-1 text-xs text-muted">Data hanya digunakan untuk keperluan pendaftaran di {SITE.name}.</p>
            <div className="flex shrink-0 gap-3">
              <Link href="/" className="inline-flex h-12 flex-1 items-center justify-center rounded-lg border border-line-strong bg-white px-5 text-[15px] font-semibold hover:border-brand hover:text-brand sm:flex-none">
                Batal
              </Link>
              <Button type="submit" size="lg" loading={sending} className="flex-1 sm:flex-none">
                Daftar Sekarang
              </Button>
            </div>
          </div>
        </form>
      </section>
    </PublicLayout>
  );
}
