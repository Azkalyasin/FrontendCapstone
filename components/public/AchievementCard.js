/* eslint-disable @next/next/no-img-element -- foto berasal dari Supabase Storage / data URL dinamis */
import { formatTanggal, ringkas } from '@/lib/format';
import { TrophyIcon } from '@/components/ui/Icons';
import { warnaKategori } from '@/lib/jenjang';

/** Kartu achievement (wireframe Pengunjung Achievement). */
export default function AchievementCard({ item, onDetail }) {
  const w = warnaKategori(item.kategori);
  return (
    <article className="group flex h-full flex-col rounded-xl border border-line-strong bg-white transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-print overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
        {item.foto ? (
          <img src={item.foto} alt={item.judulAchievement} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy" />
        ) : (
          <div className={`flex h-full w-full items-center justify-center ${w.latar}`}>
            <span className={`flex h-16 w-16 rotate-[-6deg] items-center justify-center rounded-2xl shadow-print-sm ${w.ikon}`}>
              <TrophyIcon className="h-7 w-7" />
            </span>
          </div>
        )}
        <span className={`label-ui absolute left-3 top-3 rounded-full border px-2.5 py-0.5 ${w.pil}`}>{item.kategori}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted">{formatTanggal(item.tanggalRaih)}</p>
        <h3 className="mt-2 font-display text-xl font-bold leading-tight">{item.judulAchievement}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-ink-2">{ringkas(item.deskripsi, 130)}</p>
        {onDetail && (
          <button type="button" onClick={() => onDetail(item)} className="mt-4 self-start text-sm font-semibold text-brand transition-colors hover:text-brand-dark">
            Lihat Detail →
          </button>
        )}
      </div>
    </article>
  );
}
