// Kode warna jenjang mengikuti warna seragam sekolah: SD merah, SMP biru tua, SMA abu-abu.
// Kelas Tailwind ditulis utuh (bukan dirakit dari string) agar ikut ter-generate.
const WARNA = {
  SD: {
    kelas: 'Kelas 1–6',
    seragam: 'merah putih',
    teks: 'text-sd',
    latar: 'bg-sd-soft',
    solid: 'bg-sd text-white',
    garis: 'border-sd',
    atas: 'border-t-sd',
    pil: 'border-sd/30 bg-sd-soft text-sd',
    aktif: 'aria-pressed:border-sd aria-pressed:bg-sd aria-pressed:text-white',
    titik: 'bg-sd',
  },
  SMP: {
    kelas: 'Kelas 7–9',
    seragam: 'biru putih',
    teks: 'text-smp',
    latar: 'bg-smp-soft',
    solid: 'bg-smp text-white',
    garis: 'border-smp',
    atas: 'border-t-smp',
    pil: 'border-smp/30 bg-smp-soft text-smp',
    aktif: 'aria-pressed:border-smp aria-pressed:bg-smp aria-pressed:text-white',
    titik: 'bg-smp',
  },
  SMA: {
    kelas: 'Kelas 10–12',
    seragam: 'abu-abu putih',
    teks: 'text-sma',
    latar: 'bg-sma-soft',
    solid: 'bg-sma text-white',
    garis: 'border-sma',
    atas: 'border-t-sma',
    pil: 'border-sma/30 bg-sma-soft text-sma',
    aktif: 'aria-pressed:border-sma aria-pressed:bg-sma aria-pressed:text-white',
    titik: 'bg-sma',
  },
};

const UMUM = {
  kelas: '',
  seragam: '',
  teks: 'text-brand-dark',
  latar: 'bg-accent-soft',
  solid: 'bg-brand text-white',
  garis: 'border-brand',
  atas: 'border-t-brand',
  pil: 'border-brand/30 bg-accent-soft text-brand-dark',
  aktif: 'aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white',
  titik: 'bg-brand',
};

export function warnaJenjang(kode) {
  // "SMA (Persiapan UTBK)" tetap dihitung SMA.
  const dasar = ['SMP', 'SMA', 'SD'].find((k) => String(kode || '').trim().toUpperCase().startsWith(k));
  return (dasar && WARNA[dasar]) || UMUM;
}

// Kategori achievement: akademik biru, non-akademik kuning.
export function warnaKategori(kategori) {
  return /non/i.test(String(kategori || ''))
    ? { latar: 'bg-sun-soft', ikon: 'bg-sun text-sun-ink', pil: 'border-sun bg-sun-soft text-sun-ink' }
    : { latar: 'bg-accent-soft', ikon: 'bg-brand text-white', pil: 'border-brand/30 bg-accent-soft text-brand-dark' };
}
