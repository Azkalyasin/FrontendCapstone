import { Archivo_Narrow, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const archivoNarrow = Archivo_Narrow({ variable: '--font-archivo-narrow', subsets: ['latin'], weight: ['500', '600', '700'] });

export const metadata = {
  title: { default: 'Bimbel Wanda — Bimbingan Belajar SD, SMP, SMA', template: '%s · Bimbel Wanda' },
  description: 'Website resmi Bimbel Wanda: informasi program belajar, jadwal, biaya, prestasi siswa, dan pendaftaran online.',
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} ${archivoNarrow.variable}`}>
      <body>{children}</body>
    </html>
  );
}
