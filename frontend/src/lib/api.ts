const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

function getToken() { return typeof window !== 'undefined' ? localStorage.getItem('token') : null; }

async function request(method: string, path: string, body?: any) {
  const headers: any = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(BASE + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

const get = (p: string, params?: any) => {
  const q = params ? '?' + new URLSearchParams(params).toString() : '';
  return request('GET', p + q);
};
const post = (p: string, b: any) => request('POST', p, b);
const put = (p: string, b: any) => request('PUT', p, b);
const del = (p: string) => request('DELETE', p);

export const api = {
  login: (email: string, password: string) => post('/auth/login', { email, password }),
  register: (email: string, password: string, name: string) => post('/auth/register', { email, password, name }),
  getStats: () => get('/dashboard/stats'),

  // Farmers
  getFarmers: (params?: any) => get('/farmer', params),
  getFarmer: (id: string) => get('/farmer/' + id),
  createFarmer: (data: any) => post('/farmer', data),
  updateFarmer: (id: string, data: any) => put('/farmer/' + id, data),
  deleteFarmer: (id: string) => del('/farmer/' + id),

  // Land Parcels
  getLandParcels: (params?: any) => get('/landparcel', params),
  getLandParcel: (id: string) => get('/landparcel/' + id),
  createLandParcel: (data: any) => post('/landparcel', data),
  updateLandParcel: (id: string, data: any) => put('/landparcel/' + id, data),
  deleteLandParcel: (id: string) => del('/landparcel/' + id),

  // Crops
  getCrops: (params?: any) => get('/crop', params),
  getCrop: (id: string) => get('/crop/' + id),
  createCrop: (data: any) => post('/crop', data),
  updateCrop: (id: string, data: any) => put('/crop/' + id, data),
  deleteCrop: (id: string) => del('/crop/' + id),

  // Livestock
  getLivestocks: (params?: any) => get('/livestock', params),
  getLivestock: (id: string) => get('/livestock/' + id),
  createLivestock: (data: any) => post('/livestock', data),
  updateLivestock: (id: string, data: any) => put('/livestock/' + id, data),
  deleteLivestock: (id: string) => del('/livestock/' + id),

  // Programs
  getPrograms: (params?: any) => get('/program', params),
  getProgram: (id: string) => get('/program/' + id),
  createProgram: (data: any) => post('/program', data),
  updateProgram: (id: string, data: any) => put('/program/' + id, data),
  deleteProgram: (id: string) => del('/program/' + id),
};