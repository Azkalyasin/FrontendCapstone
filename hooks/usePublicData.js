'use client';

import { useEffect, useState } from 'react';
import { getAllPrograms } from '@/services/programService';
import { getAllAchievements } from '@/services/achievementService';

/** Ambil data publik (program / achievement) dengan status loading & error. */
function usePublic(fetcher) {
  const [state, setState] = useState({ data: [], loading: true, error: '' });
  useEffect(() => {
    let active = true;
    fetcher()
      .then((data) => active && setState({ data, loading: false, error: '' }))
      .catch((e) => active && setState({ data: [], loading: false, error: e.message || 'Gagal memuat data.' }));
    return () => {
      active = false;
    };
  }, [fetcher]);
  return state;
}

export const usePrograms = () => usePublic(getAllPrograms);
export const useAchievements = () => usePublic(getAllAchievements);
