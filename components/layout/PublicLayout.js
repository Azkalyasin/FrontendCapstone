'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ContactFab from '@/components/layout/ContactFab';
import { ButtonLink } from '@/components/ui/Button';
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon, TelegramIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { FAKTA, SITE, formatPhone, hasTelegram, hasWhatsApp, telegramLink, whatsappLink } from '@/lib/site-config';

const LINKS = [
  { label: 'Program', href: '/program' },
  { label: 'Jadwal', href: '/program#jadwal' },
  { label: 'Biaya', href: '/program#jadwal' },
  { label: 'Achievement', href: '/achievement' },
  { label: 'Kontak', href: '/profil' },
];

export function Logo({ inverse = false }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${SITE.name} — beranda`}>
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl font-display text-base font-bold transition-colors ${inverse ? 'bg-white text-brand-dark' : 'bg-brand text-white group-hover:bg-brand-dark'}`}>
        BW
      </span>
      <span className="font-display text-xl font-bold tracking-tight">{SITE.name}</span>
    </Link>
  );
}

export function PublicLayout({ children }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href) => {
    const path = href.split('#')[0];
    return path === '/program' ? pathname === '/program' : pathname === path;
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold">
        Langsung ke konten
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive(link.href) && link.label !== 'Jadwal' && link.label !== 'Biaya' ? 'page' : undefined}
                className="relative px-3 py-2 text-sm font-semibold text-ink-2 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-0.5 aria-[current=page]:after:h-[3px] aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-brand aria-[current=page]:text-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Dibungkus agar kelas hidden tidak kalah oleh inline-flex bawaan tombol. */}
            <span className="hidden sm:block">
              <ButtonLink href="/daftar" size="sm">
                Daftar Sekarang
              </ButtonLink>
            </span>
            <button
              type="button"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-white lg:hidden"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-line bg-paper px-4 pb-5 pt-2 lg:hidden" aria-label="Navigasi seluler">
            <div className="mx-auto flex max-w-7xl flex-col">
              {LINKS.map((link) => (
                <Link key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="border-b border-line py-3.5 text-[15px] font-semibold">
                  {link.label}
                </Link>
              ))}
              <ButtonLink href="/daftar" onClick={() => setMenuOpen(false)} className="mt-4">
                Daftar Sekarang
              </ButtonLink>
            </div>
          </nav>
        )}
      </header>

      <main id="konten" className="flex-1">
        {children}
      </main>

      <footer className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo inverse />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
              Pusat bimbingan belajar SD, SMP, dan SMA. Mendampingi siswa sejak {FAKTA.tahunBerdiri}, dari les privat ke rumah hingga kelas terbuka untuk umum.
            </p>
          </div>
          <div>
            <h2 className="label-ui text-white/50">Menu</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link className="hover:text-brand-light" href="/program">Program belajar</Link></li>
              <li><Link className="hover:text-brand-light" href="/program#jadwal">Jadwal &amp; biaya</Link></li>
              <li><Link className="hover:text-brand-light" href="/achievement">Achievement siswa</Link></li>
              <li><Link className="hover:text-brand-light" href="/daftar">Pendaftaran online</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="label-ui text-white/50">Informasi</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link className="hover:text-brand-light" href="/profil">Profil lembaga</Link></li>
              <li><Link className="hover:text-brand-light" href="/profil#kontak">Kontak &amp; lokasi</Link></li>
              <li className="text-white/60">{SITE.hours}</li>
            </ul>
          </div>
          <div>
            <h2 className="label-ui text-white/50">Hubungi</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {hasWhatsApp && (
                <li className="flex items-start gap-2.5">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                  <a className="hover:text-brand-light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">{formatPhone(SITE.whatsapp)}</a>
                </li>
              )}
              {SITE.email && (
                <li className="flex items-start gap-2.5">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                  <a className="break-all hover:text-brand-light" href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
              )}
              {SITE.address && (
                <li className="flex items-start gap-2.5">
                  <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                  <span className="text-white/80">{SITE.address}</span>
                </li>
              )}
              {(hasWhatsApp || hasTelegram) && (
                <li className="flex gap-2 pt-1">
                  {hasWhatsApp && (
                    <a href={whatsappLink(`Halo ${SITE.name}, saya ingin bertanya.`)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 hover:border-brand hover:bg-brand hover:text-white">
                      <WhatsAppIcon className="h-4 w-4" />
                    </a>
                  )}
                  {hasTelegram && (
                    <a href={telegramLink()} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 hover:border-brand hover:bg-brand hover:text-white">
                      <TelegramIcon className="h-4 w-4" />
                    </a>
                  )}
                </li>
              )}
              {!hasWhatsApp && !SITE.email && !SITE.address && (
                <li><Link className="hover:text-brand-light" href="/profil#kontak">Lihat halaman kontak</Link></li>
              )}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <p className="mx-auto max-w-7xl px-4 py-5 tabular-nums text-[11px] text-white/50 sm:px-8">
            © {SITE.name}. Seluruh hak dilindungi.
          </p>
        </div>
      </footer>

      <ContactFab />
    </div>
  );
}

export default PublicLayout;
