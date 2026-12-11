import { AlertIcon, CheckIcon } from './Icons';

/** Label kategori/jenjang kecil bergaris. */
export function Tag({ children, tone = 'outline', className = '' }) {
  const tones = {
    outline: 'border-line-strong bg-white text-ink-2',
    solid: 'border-brand bg-brand text-white',
    accent: 'border-sun bg-sun-soft text-sun-ink',
    muted: 'border-line bg-paper text-muted',
    plain: '',
  };
  return <span className={`label-ui inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs ${tones[tone]} ${className}`}>{children}</span>;
}

/** Pesan status (berhasil/gagal) di atas form. */
export function Alert({ tone = 'error', children, className = '' }) {
  const ok = tone === 'success';
  return (
    <div role={ok ? 'status' : 'alert'} className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${ok ? 'border-success bg-[#ecfdf3] text-success' : 'border-danger bg-[#fef2f2] text-danger'} ${className}`}>
      {ok ? <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />}
      <div className="font-medium">{children}</div>
    </div>
  );
}

/** Judul bagian dengan label kecil di atasnya. */
export function SectionHeading({ eyebrow, title, description, align = 'left', className = '', as: Tag = 'h2' }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && <p className="text-sm font-semibold text-brand-dark">{eyebrow}</p>}
      <Tag className="mt-2 font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">{title}</Tag>
      {description && <p className="mt-3 text-base leading-7 text-muted">{description}</p>}
    </div>
  );
}

/** Area lembut pengganti gambar (belum ada foto). */
export function Placeholder({ label, className = '', children }) {
  return (
    <div className={`bg-soft flex items-center justify-center bg-paper ${className}`}>
      {children || (label && <span className="label-ui rounded-lg border border-line-strong bg-white px-2 py-1 text-xs">{label}</span>)}
    </div>
  );
}
