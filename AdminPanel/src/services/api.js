import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// API endpoints
export const leadsAPI = {
  // Get all leads
  getLeads: async () => {
    try {
      const response = await api.get('/leads');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch leads',
      };
    }
  },

  // Create new lead (if needed for testing)
  createLead: async (leadData) => {
    try {
      const response = await api.post('/leads', leadData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create lead',
      };
    }
  },
};

export const adminAPI = {
  // Login
  login: async (email, password) => {
    try {
      const response = await api.post('/admin/login', { email, password });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Login failed',
      };
    }
  },

  // Register (for initial setup)
  register: async (email, password) => {
    try {
      const response = await api.post('/admin/register', { email, password });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Registration failed',
      };
    }
  },
};

export default api;
