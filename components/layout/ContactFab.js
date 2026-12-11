'use client';

import { useState } from 'react';
import { SITE, hasTelegram, hasWhatsApp, telegramLink, whatsappLink } from '@/lib/site-config';
import { ChatIcon, CloseIcon, TelegramIcon, WhatsAppIcon } from '@/components/ui/Icons';

const DEFAULT_TEXT = `Halo ${SITE.name}, saya ingin bertanya tentang program bimbingan belajar.`;
const FAB = 'fixed bottom-5 right-5 z-50 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-brand-dark';


/** Tombol kontak melayang di pojok kanan bawah: WhatsApp & Telegram. */
export default function ContactFab() {
  const [open, setOpen] = useState(false);
  if (!hasWhatsApp && !hasTelegram) return null;
  // Ikon bulat saja agar tidak menutupi tombol kartu; label muncul saat pilihan chat dibuka.
  const fab = `${FAB} ${open ? 'sm:px-5' : ''}`;

  if (hasWhatsApp !== hasTelegram) {
    const isWa = hasWhatsApp;
    return (
      <a href={isWa ? whatsappLink(DEFAULT_TEXT) : telegramLink()} target="_blank" rel="noopener noreferrer" aria-label={isWa ? 'Chat via WhatsApp' : 'Chat via Telegram'} title="Tanya Admin" className={fab}>
        {isWa ? <WhatsAppIcon /> : <TelegramIcon />}
        <span className="sr-only">Tanya Admin</span>
      </a>
    );
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-64 origin-bottom-right animate-[fab-in_160ms_ease-out] overflow-hidden rounded-xl border border-line-strong bg-white shadow-print">
          <p className="border-b border-line px-4 py-3 text-sm font-semibold text-ink-2">Ada pertanyaan? Chat admin</p>
          <a href={whatsappLink(DEFAULT_TEXT)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 text-sm font-semibold hover:bg-accent-soft">
            <WhatsAppIcon /> WhatsApp
          </a>
          <a href={telegramLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border-t border-line px-4 py-3 text-sm font-semibold hover:bg-accent-soft">
            <TelegramIcon /> Telegram
          </a>
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Tutup pilihan chat' : 'Hubungi admin'} title={open ? undefined : 'Tanya Admin'} className={fab}>
        {open ? <CloseIcon /> : <ChatIcon />}
        {open && <span className="hidden sm:inline">Tutup</span>}
      </button>
    </>
  );
}
