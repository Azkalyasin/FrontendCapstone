// Base path aplikasi (mis. "/bimbel" jika website dipasang di subdirektori domain).
// Diatur lewat NEXT_PUBLIC_BASE_PATH dan dipakai juga oleh next.config.mjs.
// <Link>, router.push/replace, dan aset Next.js otomatis memakai base path ini;
// helper di bawah hanya untuk tempat yang memakai window.location secara langsung.

export function normalizeBasePath(value) {
  const trimmed = String(value || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

export const BASE_PATH = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

/** "/bimbel/admin/program" -> "/admin/program" (path di dalam aplikasi). */
export function stripBasePath(pathname) {
  if (BASE_PATH && (pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`))) {
    return pathname.slice(BASE_PATH.length) || '/';
  }
  return pathname;
}

/** "/admin/login" -> "/bimbel/admin/login" (URL lengkap untuk window.location). */
export function withBasePath(path) {
  return `${BASE_PATH}${path}`;
}
