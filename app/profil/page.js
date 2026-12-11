'use client';

import { useState } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Field';
import { ClockIcon, MailIcon, MapIcon, PhoneIcon, PinIcon, TelegramIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { Alert } from '@/components/ui/Misc';
import { FAKTA, SITE, formatPhone, hasTelegram, hasWhatsApp, telegramLink, whatsappLink } from '@/lib/site-config';

const PERJALANAN = [
  { tahun: FAKTA.tahunBerdiri, judul: 'Berawal dari les privat', teks: 'Bimbingan dilakukan dari rumah ke rumah (door to door) mengikuti kebutuhan siswa.' },
  { tahun: FAKTA.tahunBukaUmum, judul: 'Terbuka untuk umum', teks: 'Bimbel Wanda membuka kelas untuk umum bagi siswa SD, SMP, dan SMA.' },
  { tahun: 'Kini', judul: 'Pendaftaran online', teks: 'Informasi program dan pendaftaran dapat diakses melalui website ini.' },
];

export default function ProfilPage() {
  const [form, setForm] = useState({ nama: '', pesan: '' });
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  // Pesan tidak disimpan di database: langsung dibuka di WhatsApp admin dengan teks terisi.
  const kirim = (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!form.nama.trim() || !form.pesan.trim()) return setError('Nama dan pesan perlu diisi.');
    const teks = `Halo ${SITE.name}, saya ${form.nama.trim()}.\n\n${form.pesan.trim()}`;
    if (hasWhatsApp) {
      window.open(whatsappLink(teks), '_blank', 'noopener,noreferrer');
      setInfo('WhatsApp dibuka di tab baru. Tekan "Kirim" di WhatsApp untuk mengirim pesan Anda.');
    } else if (SITE.email) {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Pertanyaan dari ${form.nama.trim()}`)}&body=${encodeURIComponent(teks)}`;
    } else if (hasTelegram) {
      window.open(telegramLink(), '_blank', 'noopener,noreferrer');
    } else {
      setError('Kontak admin belum diatur. Silakan datang langsung ke lokasi kami.');
    }
  };

  const kontak = [
    SITE.address && { Icon: PinIcon, label: 'Alamat', isi: SITE.address },
    hasWhatsApp && { Icon: PhoneIcon, label: 'Telepon / WhatsApp', isi: formatPhone(SITE.whatsapp), href: whatsappLink() },
    SITE.email && { Icon: MailIcon, label: 'Email', isi: SITE.email, href: `mailto:${SITE.email}` },
    { Icon: ClockIcon, label: 'Jam operasional', isi: SITE.hours },
  ].filter(Boolean);

  return (
    <PublicLayout>
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-8 lg:pt-20">
        <p className="label-ui text-muted">Tentang kami</p>
        <h1 className="mt-2 border-b-[3px] border-sun pb-4 font-display text-5xl font-bold leading-none tracking-tight sm:text-7xl">Profil &amp; Kontak</h1>
      </section>

      {/* ===== TENTANG ===== */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
        <div className="grid overflow-hidden rounded-xl border border-line-strong bg-white lg:grid-cols-[1fr_1.15fr]">
          <div className="bg-soft border-b border-line bg-paper p-6 sm:p-8 lg:border-b-0 lg:border-r-2">
            <p className="label-ui text-xs text-muted">Perjalanan kami</p>
            <ol className="mt-6 space-y-0">
              {PERJALANAN.map((p, i) => (
                <li key={p.judul} className="relative grid grid-cols-[84px_1fr] gap-4 pb-6 last:pb-0">
                  {i < PERJALANAN.length - 1 && <span className="absolute left-[41px] top-10 h-[calc(100%-2.5rem)] w-0.5 bg-brand/40" aria-hidden="true" />}
                  <span className={`flex h-10 items-center justify-center rounded-xl border border-line-strong font-display text-xl font-bold ${i === PERJALANAN.length - 1 ? 'border-brand bg-brand text-white' : 'bg-white'}`}>{p.tahun}</span>
                  <div className="rounded-xl border border-line-strong bg-white p-3">
                    <p className="font-semibold">{p.judul}</p>
                    <p className="mt-1 text-sm leading-6 text-ink-2">{p.teks}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="p-6 sm:p-10">
            <h2 className="font-display text-3xl font-bold tracking-tight">Tentang Bimbel Wanda</h2>
            <p className="mt-4 text-lg leading-8">
              Bimbel Wanda adalah lembaga bimbingan belajar yang melayani siswa jenjang <strong>SD, SMP, dan SMA</strong>. Berdiri sejak {FAKTA.tahunBerdiri} sebagai les
              privat dari rumah ke rumah, dan sejak {FAKTA.tahunBukaUmum} membuka kelas untuk umum.
            </p>
            <p className="mt-4 leading-7 text-ink-2">
              Kami percaya setiap anak punya cara belajar masing-masing. Karena itu tersedia kelas <strong>Private</strong> untuk pendampingan satu per satu dan kelas{' '}
              <strong>Reguler</strong> untuk belajar bersama teman sebaya, didampingi tenaga pengajar yang sabar dan berpengalaman.
            </p>
            <dl className="mt-8 grid grid-cols-3 rounded-xl border border-line-strong">
              {[
                [FAKTA.jumlahTutor, 'Tutor'],
                [`${FAKTA.jumlahSiswa}+`, 'Siswa'],
                [FAKTA.jenjang.length, 'Jenjang'],
              ].map(([angka, label], i) => (
                <div key={label} className={`p-4 ${i > 0 ? 'border-l border-line' : ''}`}>
                  <dd className="font-display text-4xl font-bold leading-none">{angka}</dd>
                  <dt className="label-ui mt-1.5 text-xs text-muted">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ===== KONTAK + PESAN + PETA ===== */}
      <section id="kontak" className="mx-auto grid max-w-7xl scroll-mt-20 gap-6 px-4 pb-20 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-6">
          <div className="rounded-xl border border-line-strong bg-white p-6">
            <h2 className="border-b border-line pb-3 font-display text-2xl font-bold">Informasi Kontak</h2>
            <ul className="mt-5 space-y-5">
              {kontak.map(({ Icon, label, isi, href }) => (
                <li key={label} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-strong">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="label-ui text-xs text-muted">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="mt-0.5 block break-all font-medium hover:underline">
                        {isi}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-medium">{isi}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {(hasWhatsApp || hasTelegram) && (
              <div className="mt-6 flex gap-2 border-t border-line pt-5">
                {hasWhatsApp && (
                  <a href={whatsappLink(`Halo ${SITE.name}, saya ingin bertanya.`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-line-strong px-3 text-sm font-semibold hover:border-brand hover:text-brand">
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                  </a>
                )}
                {hasTelegram && (
                  <a href={telegramLink()} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-line-strong px-3 text-sm font-semibold hover:border-brand hover:text-brand">
                    <TelegramIcon className="h-4 w-4" /> Telegram
                  </a>
                )}
              </div>
            )}
          </div>

          <form onSubmit={kirim} className="rounded-xl border border-line-strong bg-white p-6" noValidate>
            <h2 className="border-b border-line pb-3 font-display text-2xl font-bold">Kirim Pesan</h2>
            <p className="mt-3 text-sm text-muted">Pesan akan dibuka di WhatsApp admin sehingga balasan langsung masuk ke ponsel Anda.</p>
            <div className="mt-5 space-y-4">
              {error && <Alert>{error}</Alert>}
              {info && <Alert tone="success">{info}</Alert>}
              <Input id="nama" label="Nama lengkap" placeholder="Masukkan nama Anda" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} maxLength={100} />
              <Textarea id="pesan" label="Pesan" placeholder="Tulis pertanyaan Anda di sini…" value={form.pesan} onChange={(e) => setForm({ ...form, pesan: e.target.value })} maxLength={1000} />
              <Button type="submit" className="w-full" size="lg">
                <WhatsAppIcon className="h-4 w-4" /> Kirim Pesan
              </Button>
            </div>
          </form>
        </div>

        <div className="flex min-h-[420px] flex-col overflow-hidden rounded-xl border border-line-strong bg-white">
          <div className="label-ui flex items-center gap-2 bg-brand px-4 py-3 text-white">
            <MapIcon className="h-4 w-4" /> Lokasi Kami
          </div>
          {SITE.mapsEmbedUrl ? (
            <iframe title={`Peta lokasi ${SITE.name}`} src={SITE.mapsEmbedUrl} className="min-h-[380px] w-full flex-1 grayscale-[40%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <div className="bg-soft flex flex-1 flex-col items-center justify-center gap-3 bg-paper p-8 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-brand-dark">
                <PinIcon className="h-7 w-7" />
              </span>
              <p className="max-w-xs text-sm text-ink-2">{SITE.address || 'Peta lokasi belum diatur. Hubungi admin untuk petunjuk arah.'}</p>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
