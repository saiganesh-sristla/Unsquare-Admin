import axios, { AxiosError } from 'axios';
import { Lead, ApiResponse } from '../types';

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
    if (token && config.headers) {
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
  getLeads: async (): Promise<ApiResponse<Lead[]>> => {
    try {
      const response = await api.get('/leads');
      return { success: true, data: response.data };
    } catch (error) {
      const axiosError = error as AxiosError<any>;
      return {
        success: false,
        error: axiosError.response?.data?.error || 'Failed to fetch leads',
      };
    }
  },

  // Create new lead (if needed for testing)
  createLead: async (leadData: Partial<Lead>): Promise<ApiResponse<Lead>> => {
    try {
      const response = await api.post('/leads', leadData);
      return { success: true, data: response.data };
    } catch (error) {
      const axiosError = error as AxiosError<any>;
      return {
        success: false,
        error: axiosError.response?.data?.error || 'Failed to create lead',
      };
    }
  },
};

export const adminAPI = {
  // Login
  login: async (email: string, password: string): Promise<ApiResponse<{ token: string }>> => {
    try {
      const response = await api.post('/admin/login', { email, password });
      return { success: true, data: response.data };
    } catch (error) {
      const axiosError = error as AxiosError<any>;
      return {
        success: false,
        error: axiosError.response?.data?.error || 'Login failed',
      };
    }
  },

  // Register (for initial setup)
  register: async (email: string, password: string): Promise<ApiResponse<any>> => {
    try {
      const response = await api.post('/admin/register', { email, password });
      return { success: true, data: response.data };
    } catch (error) {
      const axiosError = error as AxiosError<any>;
      return {
        success: false,
        error: axiosError.response?.data?.error || 'Registration failed',
      };
    }
  },
};

export default api;
