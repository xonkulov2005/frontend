import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const scanNetwork = (ipRange) => api.post('/scan', { ipRange });
export const analyzeWifi = (data) => api.post('/analyze', data);
export const auditRouter = (data) => api.post('/audit', data);
export const getReports = () => api.get('/reports');
export const getReportById = (id) => api.get(`/reports/${id}`);
