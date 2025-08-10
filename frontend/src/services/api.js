import axios from 'axios';

// Create axios instance with base URL
const API = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post('http://127.0.0.1:8000/api/token/refresh/', {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('access_token', access);

        // Retry the original request with new token
        originalRequest.headers.Authorization = `Bearer ${access}`;
        return API(originalRequest);
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API functions
export const authAPI = {
  register: (userData) => API.post('/api/auth/register/', userData),
  login: (credentials) => API.post('/api/auth/login/', credentials),
  refreshToken: (refreshToken) => API.post('/api/token/refresh/', { refresh: refreshToken }),
};

// Tasks API functions
export const tasksAPI = {
  getTasks: (params = {}) => API.get('/api/tasks/', { params }),
  createTask: (taskData) => API.post('/api/tasks/', taskData),
  updateTask: (id, taskData) => API.put(`/api/tasks/${id}/`, taskData),
  deleteTask: (id) => API.delete(`/api/tasks/${id}/`),
  partialUpdateTask: (id, taskData) => API.patch(`/api/tasks/${id}/`, taskData),
};

export default API; 