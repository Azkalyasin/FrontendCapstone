export function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

/** 'YYYY-MM-DD' atau ISO -> '12 Agu 2025' (tanpa geser zona waktu untuk tanggal murni). */
export function formatTanggal(value) {
  if (!value) return '–';
  const s = String(value);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const [y, m, d] = s.split('-').map(Number);
    return `${d} ${BULAN[m - 1]} ${y}`;
  }
  const date = new Date(s);
  if (Number.isNaN(date.getTime())) return '–';
  return `${date.getDate()} ${BULAN[date.getMonth()]} ${date.getFullYear()}`;
}

/** Potong teks panjang untuk ringkasan. */
export function ringkas(text = '', max = 120) {
  const s = String(text).trim();
  return s.length > max ? `${s.slice(0, max).trimEnd()}…` : s;
}

// ---- Input masking (dipakai langsung di onChange) ----

/** Nomor HP: hanya angka (boleh diawali +), maks 15 digit, dikelompokkan per 4 -> "0812 3456 7890". */
export function maskTelepon(raw) {
  const s = String(raw ?? '');
  const plus = s.trimStart().startsWith('+');
  const digits = s.replace(/\D/g, '').slice(0, 15);
  const grouped = digits.match(/.{1,4}/g)?.join(' ') ?? '';
  return (plus ? '+' : '') + grouped;
}

/** Angka bulat: buang selain angka, tampilkan dengan pemisah ribuan -> "350.000". */
export function maskAngka(raw, maxDigits = 10) {
  const digits = String(raw ?? '').replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, maxDigits);
  return digits ? Number(digits).toLocaleString('id-ID') : '';
}
