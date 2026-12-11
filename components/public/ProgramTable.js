import Link from 'next/link';
import { formatRupiah } from '@/lib/format';
import { warnaJenjang } from '@/lib/jenjang';

/** Tabel "Jadwal & Biaya" (wireframe Landing Page & Program & Jadwal). */
export default function ProgramTable({ programs, loading, error }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line-strong bg-white">
      <table className="w-full min-w-[680px] border-collapse text-left">
        <caption className="sr-only">Jadwal dan biaya program belajar</caption>
        <thead>
          <tr className="bg-paper-2 text-ink-2">
            <th scope="col" className="label-ui px-4 py-3">Program</th>
            <th scope="col" className="label-ui px-4 py-3">Jenjang</th>
            <th scope="col" className="label-ui px-4 py-3">Hari / Waktu</th>
            <th scope="col" className="label-ui px-4 py-3 text-right">Biaya / Bulan</th>
            <th scope="col" className="label-ui px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {loading &&
            Array.from({ length: 3 }).map((_, i) => (
              <tr key={i} className="border-t border-line">
                {Array.from({ length: 5 }).map((__, j) => (
                  <td key={j} className="px-4 py-4"><span className="block h-3 w-2/3 animate-pulse bg-paper-2" /></td>
                ))}
              </tr>
            ))}
          {!loading && error && (
            <tr><td colSpan={5} className="px-4 py-10 text-center text-sm text-danger">{error}</td></tr>
          )}
          {!loading && !error && programs.length === 0 && (
            <tr><td colSpan={5} className="px-4 py-10 text-center text-sm text-muted">Belum ada program yang tersedia.</td></tr>
          )}
          {!loading &&
            !error &&
            programs.map((p) => (
              <tr key={p.id} className="border-t border-line transition-colors hover:bg-accent-soft/60">
                <td className="px-4 py-3.5 font-semibold">{p.namaProgram}</td>
                <td className="px-4 py-3.5"><span className={`label-ui inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 ${warnaJenjang(p.jenjang).pil}`}>{p.jenjang}</span></td>
                <td className="px-4 py-3.5 text-sm text-ink-2">{p.jadwal || '–'}</td>
                <td className="px-4 py-3.5 text-right tabular-nums text-sm font-semibold">{formatRupiah(p.biaya)}</td>
                <td className="px-4 py-3.5 text-right">
                  <Link href={`/daftar?program=${p.id}`} className="inline-flex h-8 items-center rounded-lg bg-brand px-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">
                    Daftar
                  </Link>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
