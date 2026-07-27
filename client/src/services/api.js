// Axios-based API client for the Express backend.
// All endpoints live under /api. In dev the Vite proxy forwards /api to the
// Express server on :5000; VITE_API_URL can override the base URL if needed.

import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// --- Sort history --------------------------------------------------------
export const getHistory = () => api.get('/history').then((r) => r.data);

export const addHistory = (entry) => api.post('/history', entry).then((r) => r.data);

export const clearHistory = () => api.delete('/history').then((r) => r.data);

// --- Custom arrays -------------------------------------------------------
export const getCustomArrays = () => api.get('/custom-arrays').then((r) => r.data);

export const addCustomArray = (payload) =>
  api.post('/custom-arrays', payload).then((r) => r.data);

export const removeCustomArray = (id) =>
  api.delete(`/custom-arrays/${id}`).then((r) => r.data);

export const clearCustomArrays = () =>
  api.delete('/custom-arrays').then((r) => r.data);

export default api;
