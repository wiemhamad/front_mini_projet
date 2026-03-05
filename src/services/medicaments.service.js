import api from './api';

export async function getAllMedicaments() {
  const res = await api.get('/medicaments');

  // Spring Data REST (HAL)
  const embedded = res.data?._embedded;
  if (embedded && typeof embedded === 'object') {
    const list = embedded.medicaments; 
    return Array.isArray(list) ? list : [];
  }

  // si jamais l'API renvoie un tableau direct
  if (Array.isArray(res.data)) return res.data;

  return [];
}

export async function createMedicament(payload) {
  const res = await api.post('/medicaments', payload);
  return res.data;
}

export async function updateMedicament(reference, payload) {
  const res = await api.put(`/medicaments/${reference}`, payload);
  return res.data;
}

export async function deleteMedicament(reference) {
  await api.delete(`/medicaments/${reference}`);
}
