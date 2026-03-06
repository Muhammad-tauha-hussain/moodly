import axios from 'axios';

const API_BASE_URL = 'http://localhost:3333/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  updatePreferences: (data) => api.put('/auth/preferences', data),
};

export const moodAPI = {
  create: (data) => api.post('/mood', data),
  getAll: () => api.get('/mood'),
  delete: (id) => api.delete(`/mood/${id}`),
};

export const journalAPI = {
  create: (data) => api.post('/journal', data),
  getAll: () => api.get('/journal'),
  delete: (id) => api.delete(`/journal/${id}`),
};

export const goalAPI = {
  create: (data) => api.post('/goals', data),
  getAll: () => api.get('/goals'),
  update: (id, data) => api.put(`/goals/${id}`, data),
};

export const reminderAPI = {
  create: (data) => api.post('/reminders', data),
  getAll: () => api.get('/reminders'),
};

export const postAPI = {
  create: (data) => api.post('/posts', data),
  getAll: () => api.get('/posts'),
};

export default api;