import apiClient from '@/lib/api';

// Publik: daftar()
export const submitPendaftaran = async (data) => (await apiClient.post('/pendaftar', data)).data;

// Admin: kelolaDataPendaftar() — params: { page, limit, search, jenisKelas, idProgram, status }
export const getPendaftar = async (params = {}) => {
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null));
  const query = new URLSearchParams(clean).toString();
  return (await apiClient.get(`/pendaftar?${query}`, { auth: true })).data; // { pendaftar, pagination }
};

export const getPendaftarById = async (id) => (await apiClient.get(`/pendaftar/${id}`, { auth: true })).data;

// Admin: ubah status pendaftar ('Baru' | 'Aktif' | 'Selesai')
export const updateStatusPendaftar = async (id, status) =>
  (await apiClient.patch(`/pendaftar/${id}/status`, { status }, { auth: true })).data;

export const deletePendaftar = async (id) => apiClient.delete(`/pendaftar/${id}`, { auth: true });
