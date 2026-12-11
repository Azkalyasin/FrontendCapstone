'use client';

import { useEffect, useRef } from 'react';
import { Button } from './Button';
import { AlertIcon, CloseIcon, LogoutIcon } from './Icons';

/** Dialog modal: tutup dengan Esc / klik latar / tombol X. Fokus dipindah ke dalam dialog. */
export function Modal({ isOpen, onClose, title, children, size = 'md', footer }) {
  const panel = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const sizes = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl' };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto">
      <div className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          ref={panel}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={typeof title === 'string' ? title : undefined}
          className={`relative w-full animate-[pop-in_160ms_ease-out] rounded-xl border border-line-strong bg-white shadow-print outline-none ${sizes[size]}`}
        >
          {title && (
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
              <h2 className="font-display text-xl font-bold tracking-tight">{title}</h2>
              <button type="button" onClick={onClose} aria-label="Tutup" className="flex h-8 w-8 items-center justify-center hover:bg-paper-2">
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          )}
          <div className="px-5 py-5">{children}</div>
          {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line bg-paper px-5 py-3.5">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

/** Dialog konfirmasi (hapus/keluar) mengikuti wireframe: ikon, judul, pesan, BATAL + aksi. */
export function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Ya, lanjutkan', loading = false, tone = 'danger', icon }) {
  return (
    <Modal isOpen={isOpen} onClose={loading ? undefined : onClose} size="sm">
      <div className="text-center">
        <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${tone === 'danger' ? 'bg-[#fef2f2] text-danger' : 'bg-accent text-brand-dark'}`}>
          {icon || (tone === 'danger' ? <AlertIcon className="h-7 w-7" /> : <LogoutIcon className="h-7 w-7" />)}
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">{title}</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">{message}</p>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={onClose} disabled={loading}>Batal</Button>
          <Button variant={tone === 'danger' ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>{confirmLabel}</Button>
        </div>
      </div>
    </Modal>
  );
}
