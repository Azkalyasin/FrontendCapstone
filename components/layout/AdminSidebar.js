'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookIcon, CloseIcon, GridIcon, LogoutIcon, TrophyIcon, UsersIcon } from '@/components/ui/Icons';

const MENU = [
  { label: 'Dashboard', href: '/admin/dashboard', Icon: GridIcon },
  { label: 'Data Pendaftar', href: '/admin/pendaftar', Icon: UsersIcon },
  { label: 'Program Belajar', href: '/admin/program', Icon: BookIcon },
  { label: 'Kelola Achievement', href: '/admin/achievement', Icon: TrophyIcon },
];

export function AdminSidebar({ mobileOpen = false, onNavigate = () => {}, onLogout = () => {}, user = null }) {
  const pathname = usePathname();

  return (
    <aside
      className={`${mobileOpen ? 'fixed inset-y-0 left-0 z-50 flex w-[264px] shadow-print' : 'hidden'} h-screen flex-col border-r border-line bg-paper md:sticky md:top-0 md:z-auto md:flex md:w-[248px] md:shrink-0 md:shadow-none`}
    >
      <div className="flex items-center gap-3 border-b border-line px-5 py-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-base font-bold text-white" aria-hidden="true">BW</span>
        <div className="min-w-0">
          <p className="font-display text-lg font-bold leading-none tracking-tight">Admin Console</p>
          <p className="label-ui mt-1 text-xs text-muted">System Management</p>
        </div>
        <button type="button" onClick={onNavigate} className="ml-auto flex h-8 w-8 items-center justify-center md:hidden" aria-label="Tutup navigasi">
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Menu admin">
        <ul className="space-y-1.5">
          {MENU.map(({ label, href, Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    active ? 'bg-brand text-white shadow-sm shadow-brand/30' : 'text-ink-2 hover:bg-accent-soft hover:text-brand-dark'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-line px-3 py-4">
        {user && (
          <div className="mb-3 flex items-center gap-3 px-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun text-ink text-xs font-bold uppercase">
              {(user.namaLengkap || user.username || 'A').slice(0, 1)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.namaLengkap || user.username}</p>
              <p className="truncate tabular-nums text-[11px] text-muted">@{user.username}</p>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            onNavigate();
            onLogout();
          }}
          className="flex w-full items-center gap-3 rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm font-semibold transition-colors hover:border-danger hover:bg-danger hover:text-white"
        >
          <LogoutIcon className="h-[18px] w-[18px]" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
