// Sama dengan normalizeBasePath() di lib/base-path.js (ditulis ulang agar config tidak memuat modul aplikasi).
const normalizeBasePath = (value) => {
  const trimmed = String(value || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
};

// Header keamanan dasar untuk semua halaman (hasil pentest).
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Kosong = dipasang di root domain. Isi NEXT_PUBLIC_BASE_PATH (mis. /bimbel) agar website
  // dapat berjalan di subdirektori tanpa mengubah kode.
  basePath: normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH),
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
