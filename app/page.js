'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import AchievementCard from '@/components/public/AchievementCard';
import AchievementDetail from '@/components/public/AchievementDetail';
import ProgramTable from '@/components/public/ProgramTable';
import { ButtonLink } from '@/components/ui/Button';
import { ArrowRightIcon, AwardIcon, CalendarIcon, TeacherIcon, UsersIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/Misc';
import { useAchievements, usePrograms } from '@/hooks/usePublicData';
import { formatRupiah } from '@/lib/format';
import { warnaJenjang } from '@/lib/jenjang';
import { FAKTA, SITE, hasWhatsApp, whatsappLink } from '@/lib/site-config';

const JENJANG = [
  { kode: 'SD', judul: 'Tingkat SD', teks: 'Penguatan dasar membaca, menulis, berhitung, dan pendampingan tugas sekolah dengan suasana belajar yang menyenangkan.' },
  { kode: 'SMP', judul: 'Tingkat SMP', teks: 'Pemahaman konsep mata pelajaran inti, latihan soal terarah, dan persiapan ulangan maupun ujian sekolah.' },
  { kode: 'SMA', judul: 'Tingkat SMA', teks: 'Pendalaman materi, latihan soal ujian, dan persiapan menuju perguruan tinggi.' },
];

export default function HomePage() {
  const programs = usePrograms();
  const achievements = useAchievements();
  const [detail, setDetail] = useState(null);

  const ringkasJenjang = (kode) => {
    const list = programs.data.filter((p) => p.jenjang === kode);
    return { jumlah: list.length, mulai: list.length ? Math.min(...list.map((p) => p.biaya)) : null };
  };

  const stats = [
    { Icon: CalendarIcon, angka: FAKTA.tahunBerdiri, label: 'Tahun berdiri' },
    { Icon: TeacherIcon, angka: FAKTA.jumlahTutor, label: 'Tenaga pengajar' },
    { Icon: UsersIcon, angka: `${FAKTA.jumlahSiswa}+`, label: 'Siswa dibimbing' },
    { Icon: AwardIcon, angka: achievements.loading ? '–' : achievements.data.length, label: 'Prestasi tercatat' },
  ];

  return (
    <PublicLayout>
      {/* ===== HERO ===== */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div className="flex flex-col justify-center">
            <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-line-strong bg-white py-1 pl-2 pr-3.5 text-sm font-medium text-ink-2">
              <span className="flex -space-x-1" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-sd ring-2 ring-white" />
                <span className="h-3 w-3 rounded-full bg-smp ring-2 ring-white" />
                <span className="h-3 w-3 rounded-full bg-sma ring-2 ring-white" />
              </span>
              SD, SMP, dan SMA sejak {FAKTA.tahunBerdiri}
            </p>
            <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-[4.4rem]">
              Bimbingan belajar berkualitas untuk masa depan <span className="mark-accent">cerah</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-2">
              {SITE.name} mendampingi siswa SD, SMP, dan SMA belajar lebih terarah, dengan kelas <strong>Private</strong> maupun{' '}
              <strong>Reguler</strong> sesuai kebutuhan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/daftar" size="lg">
                Daftar Sekarang <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/program" size="lg" variant="outline">
                Lihat Program
              </ButtonLink>
            </div>
          </div>

          {/* Visual hero: kartu bertumpuk bergaya wireframe */}
          <div className="relative mx-auto w-full max-w-md self-center lg:max-w-none" aria-hidden="true">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-sun-soft ring-1 ring-sun/60" />
            <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-white shadow-print">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="label-ui text-xs">Kartu Belajar</span>
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sun" />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-px bg-line">
                <div className="bg-paper p-6">
                  <p className="font-display text-6xl font-bold leading-none">{FAKTA.jumlahSiswa}</p>
                  <p className="label-ui mt-2 text-xs text-muted">Siswa aktif</p>
                </div>
                <div className="bg-paper p-6">
                  <p className="font-display text-6xl font-bold leading-none">{FAKTA.jumlahTutor}</p>
                  <p className="label-ui mt-2 text-xs text-muted">Tutor</p>
                </div>
                <div className="col-span-2 bg-white p-6">
                  <p className="label-ui text-xs text-muted">Pilihan kelas</p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-line-strong p-3">
                      <p className="font-display text-xl font-bold">Private</p>
                      <p className="text-xs text-muted">1 siswa, jadwal fleksibel</p>
                    </div>
                    <div className="rounded-xl border border-brand bg-brand p-3 text-white">
                      <p className="font-display text-xl font-bold">Reguler</p>
                      <p className="text-xs text-white/70">Belajar berkelompok</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -left-3 -top-8 rotate-[-4deg] rounded-full bg-sun px-4 py-1.5 text-sm font-bold text-ink shadow-lg shadow-sun/40">
              Daftar online!
            </div>
          </div>
        </div>
      </section>

      {/* Pita berjalan */}
      <div className="overflow-hidden border-b border-line bg-brand py-3 text-white" aria-hidden="true">
        <p className="whitespace-nowrap text-center text-sm font-medium [&>b]:mx-3 [&>b]:font-normal [&>b]:text-sun">
          SD <b>✦</b> SMP <b>✦</b> SMA <b>✦</b> Kelas Private <b>✦</b> Kelas Reguler <b>✦</b> Pendaftaran online <b>✦</b> Sejak {FAKTA.tahunBerdiri}
        </p>
      </div>

      {/* ===== PROGRAM BELAJAR ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading title="Program Belajar" description="Pilih jenjang yang sesuai. Setiap jenjang tersedia kelas Private dan Reguler." />
          <Link href="/program" className="shrink-0 text-sm font-semibold text-brand hover:text-brand-dark">Semua program →</Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {JENJANG.map((j) => {
            const r = ringkasJenjang(j.kode);
            const w = warnaJenjang(j.kode);
            return (
              <article key={j.kode} className={`group flex flex-col overflow-hidden rounded-xl border border-t-[6px] border-line-strong bg-white transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-print ${w.atas}`}>
                <div className={`flex h-36 items-end justify-between border-b border-line p-5 ${w.latar}`}>
                  <span className={`font-display text-7xl font-bold leading-none ${w.teks}`}>{j.kode}</span>
                  <span className={`text-sm font-semibold ${w.teks}`}>{w.kelas}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl font-bold">{j.judul}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-ink-2">{j.teks}</p>
                  <dl className="mt-5 grid grid-cols-2 border-t border-line pt-4 text-sm">
                    <div>
                      <dt className="label-ui text-xs text-muted">Program</dt>
                      <dd className="mt-1 font-semibold">{programs.loading ? '…' : `${r.jumlah} kelas`}</dd>
                    </div>
                    <div>
                      <dt className="label-ui text-xs text-muted">Mulai dari</dt>
                      <dd className="mt-1 tabular-nums font-semibold">{programs.loading ? '…' : r.mulai !== null ? formatRupiah(r.mulai) : '–'}</dd>
                    </div>
                  </dl>
                  <ButtonLink href={`/program?jenjang=${j.kode}`} variant="outline" className="mt-5 w-full">
                    Detail Program
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ===== JEJAK PRESTASI ===== */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading title="Jejak Prestasi" description="Perjalanan kami dari les privat ke rumah hingga kelas yang terbuka untuk umum." />
            <Link href="/achievement" className="shrink-0 text-sm font-semibold text-brand hover:text-brand-dark">Semua achievement →</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 rounded-xl border border-line-strong lg:grid-cols-4">
            {stats.map(({ Icon, angka, label }, i) => (
              <div key={label} className={`p-6 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
                <Icon className="h-6 w-6 text-brand" />
                <p className="mt-6 font-display text-5xl font-bold leading-none">{angka}</p>
                <p className="label-ui mt-2 text-xs text-muted">{label}</p>
              </div>
            ))}
          </div>
          {!achievements.loading && achievements.data.length > 0 && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {achievements.data.slice(0, 3).map((a) => (
                <AchievementCard key={a.id} item={a} onDetail={setDetail} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== JADWAL & INVESTASI ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading title="Jadwal & Investasi" description="Jadwal dan biaya per bulan setiap program. Klik Daftar untuk langsung mengisi formulir." />
        <div className="mt-10">
          <ProgramTable programs={programs.data} loading={programs.loading} error={programs.error} />
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="px-4 pb-20 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl border border-sun bg-sun-soft p-8 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold leading-none sm:text-4xl">Siap mulai belajar?</h2>
            <p className="mt-3 max-w-xl text-ink-2">Isi formulir pendaftaran online. Admin akan menghubungi Anda melalui WhatsApp untuk konfirmasi jadwal.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/daftar" size="lg">Daftar Sekarang</ButtonLink>
            {hasWhatsApp && (
              <a href={whatsappLink(`Halo ${SITE.name}, saya ingin bertanya tentang program belajar.`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-lg border border-line-strong bg-white px-5 text-[15px] font-semibold hover:border-brand hover:text-brand">
                <WhatsAppIcon className="h-4 w-4" /> Tanya via WA
              </a>
            )}
          </div>
        </div>
      </section>

      <AchievementDetail item={detail} onClose={() => setDetail(null)} />
    </PublicLayout>
  );
}
