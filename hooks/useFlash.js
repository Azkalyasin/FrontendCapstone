'use client';

import { useEffect, useState } from 'react';

/** Baca pesan sukses sekali pakai dari ?pesan=ditambahkan|diperbarui lalu bersihkan URL. */
export function useFlash(subjek) {
  const [flash, setFlash] = useState('');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pesan = params.get('pesan');
    if (!pesan) return;
    if (['ditambahkan', 'diperbarui'].includes(pesan)) setFlash(`${subjek} berhasil ${pesan}.`); // eslint-disable-line react-hooks/set-state-in-effect -- sinkron dari URL sekali saat mount
    window.history.replaceState(null, '', window.location.pathname);
  }, [subjek]);
  return [flash, setFlash];
}
