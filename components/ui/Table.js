/**
 * Tabel data bergaya wireframe: kepala biru muda, garis tipis, sudut melengkung.
 * columns: [{ header, accessor?, render?(row, index), className?, headClassName? }]
 */
export function Table({ columns, data, rowKey = 'id', loading = false, empty = 'Belum ada data.', caption }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line-strong bg-white">
      <table className={`w-full border-collapse text-left ${loading || data.length ? 'min-w-[720px]' : ''}`}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-accent-soft text-brand-dark">
            {columns.map((c, i) => (
              <th key={i} scope="col" className={`label-ui px-4 py-3 font-semibold ${c.headClassName || ''}`}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <tr key={i} className="border-t border-line">
                {columns.map((c, j) => (
                  <td key={j} className="px-4 py-4">
                    <span className="block h-3 w-3/4 animate-pulse bg-paper-2" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-12 text-center text-sm text-muted">
                {empty}
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={row[rowKey] ?? i} className="border-t border-line align-top transition-colors hover:bg-accent-soft/50">
                {columns.map((c, j) => (
                  <td key={j} className={`px-4 py-3.5 text-sm ${c.className || ''}`}>
                    {c.render ? c.render(row, i) : row[c.accessor]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/** Navigasi halaman: "Menampilkan x–y dari n data" + Prev / nomor / Next. */
export function Pagination({ page, totalPages, total, pageSize, onChange }) {
  if (!total) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1);
  const btn = 'flex h-8 min-w-8 items-center justify-center rounded-lg border border-line-strong px-2 tabular-nums text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="tabular-nums text-xs text-muted">
        Menampilkan {from}–{to} dari {total} data
      </p>
      <nav className="flex items-center gap-1" aria-label="Navigasi halaman">
        <button type="button" className={`${btn} bg-white hover:bg-paper-2`} onClick={() => onChange(page - 1)} disabled={page <= 1}>
          Prev
        </button>
        {pages.map((p, i) => (
          <span key={p} className="flex items-center gap-1">
            {i > 0 && p - pages[i - 1] > 1 && <span className="px-1 tabular-nums text-xs text-muted">…</span>}
            <button
              type="button"
              aria-current={p === page ? 'page' : undefined}
              className={`${btn} ${p === page ? 'border-brand bg-brand text-white' : 'bg-white hover:bg-paper-2'}`}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          </span>
        ))}
        <button type="button" className={`${btn} bg-white hover:bg-paper-2`} onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
          Next
        </button>
      </nav>
    </div>
  );
}
