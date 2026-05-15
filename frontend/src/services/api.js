// src/services/api.js
import axios from "axios";

// ─── Axios Instance ───────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10000, // 10 second timeout
});

// ─── Attach / Remove token on all requests ────────────────────────────────────
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

// ─── Response Interceptor: auto-handle 401 (token expired) ───────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired — clean up and redirect to login
      localStorage.removeItem("moodly_token");
      setAuthToken(null);
      // Only redirect if not already on auth page
      if (!window.location.pathname.includes("/auth")) {
        window.location.href = "/auth";
      }
    }
    return Promise.reject(error);
  }
);

// ════════════════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════════════════
//  AUTH API
// ════════════════════════════════════════════════════════════════════════════
export const authAPI = {
  register: (data)          => api.post("/auth/register", data),
  login: (data)             => api.post("/auth/login", data),
  logout: ()                => api.post("/auth/logout"),
  getMe: ()                 => api.get("/auth/me"),
  updateProfile: (data)     => api.put("/auth/profile", data),
  updatePassword: (data)    => api.put("/auth/password", data),
  updatePreferences: (data) => api.put("/auth/preferences", data), // ✅ New endpoint for all preferences
};

// ════════════════════════════════════════════════════════════════════════════
//  MOOD API
// ════════════════════════════════════════════════════════════════════════════
export const moodAPI = {
  getAll: (params = {})        => api.get("/mood", { params }),
  getById: (id)                => api.get(`/mood/${id}`),
  getStats: ()                 => api.get("/mood/stats"),
  create: (data)               => api.post("/mood", data),
  update: (id, data)           => api.put(`/mood/${id}`, data),
  delete: (id)                 => api.delete(`/mood/${id}`),
};

// ════════════════════════════════════════════════════════════════════════════
//  JOURNAL API
// ════════════════════════════════════════════════════════════════════════════
export const journalAPI = {
  getAll: (params = {})        => api.get("/journal", { params }),
  getById: (id)                => api.get(`/journal/${id}`),
  create: (data)               => api.post("/journal", data),
  update: (id, data)           => api.put(`/journal/${id}`, data),
  delete: (id)                 => api.delete(`/journal/${id}`),
};

// ════════════════════════════════════════════════════════════════════════════
//  GOAL API
// ════════════════════════════════════════════════════════════════════════════
export const goalAPI = {
  getAll: (params = {})        => api.get("/goals", { params }),
  getById: (id)                => api.get(`/goals/${id}`),
  create: (data)               => api.post("/goals", data),
  update: (id, data)           => api.put(`/goals/${id}`, data),
  updateProgress: (id, progress) => api.patch(`/goals/${id}/progress`, { progress }),
  delete: (id)                 => api.delete(`/goals/${id}`),
};

// ════════════════════════════════════════════════════════════════════════════
//  REMINDER API
// ════════════════════════════════════════════════════════════════════════════
export const reminderAPI = {
  getAll: (params = {})        => api.get("/reminders", { params }),
  getById: (id)                => api.get(`/reminders/${id}`),
  create: (data)               => api.post("/reminders", data),
  update: (id, data)           => api.put(`/reminders/${id}`, data),
  toggle: (id)                 => api.patch(`/reminders/${id}/toggle`),
  delete: (id)                 => api.delete(`/reminders/${id}`),
};

// ════════════════════════════════════════════════════════════════════════════
//  POST API
// ════════════════════════════════════════════════════════════════════════════
export const postAPI = {
  getAll: (params = {})        => api.get("/posts", { params }),
  getMyPosts: (params = {})    => api.get("/posts/me", { params }),
  getById: (id)                => api.get(`/posts/${id}`),
  create: (data)               => api.post("/posts", data),
  update: (id, data)           => api.put(`/posts/${id}`, data),
  toggleLike: (id)             => api.patch(`/posts/${id}/like`),
  delete: (id)                 => api.delete(`/posts/${id}`),
};

export default api;