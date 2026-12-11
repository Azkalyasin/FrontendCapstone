/* eslint-disable @next/next/no-img-element -- foto dinamis */
import { Modal } from '@/components/ui/Modal';
import { formatTanggal } from '@/lib/format';
import { TrophyIcon } from '@/components/ui/Icons';
import { warnaKategori } from '@/lib/jenjang';

export default function AchievementDetail({ item, onClose }) {
  const w = warnaKategori(item?.kategori);
  return (
    <Modal isOpen={Boolean(item)} onClose={onClose} title="Detail Achievement" size="lg">
      {item && (
        <div className="grid gap-5 sm:grid-cols-[1fr_1.2fr]">
          {item.foto ? (
            <img src={item.foto} alt={item.judulAchievement} className="aspect-[4/3] w-full rounded-xl border border-line-strong object-cover" />
          ) : (
            <div className={`flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-line-strong ${w.latar}`} aria-hidden="true">
              <span className={`flex h-16 w-16 rotate-[-6deg] items-center justify-center rounded-2xl shadow-print-sm ${w.ikon}`}>
                <TrophyIcon className="h-8 w-8" />
              </span>
            </div>
          )}
          <div>
            <div className="flex flex-wrap gap-2">
              <span className={`label-ui rounded-full border px-2.5 py-0.5 ${w.pil}`}>{item.kategori}</span>
              <span className="label-ui rounded-full border border-line-strong px-2.5 py-0.5 text-ink-2">{formatTanggal(item.tanggalRaih)}</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight">{item.judulAchievement}</h3>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-ink-2">{item.deskripsi || 'Tidak ada deskripsi.'}</p>
          </div>
        </div>
      )}
    </Modal>
  );
}
