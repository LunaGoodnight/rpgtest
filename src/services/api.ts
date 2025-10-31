import axios from 'axios';
import { AuthResponse, Avatar } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: async (username: string, email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/api/auth/register', {
      username,
      email,
      password
    });
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/api/auth/login', {
      email,
      password
    });
    return response.data;
  }
};

export const avatarAPI = {
  getAvatar: async (): Promise<Avatar> => {
    const response = await api.get<{ avatar: Avatar }>('/api/avatar');
    return response.data.avatar;
  },

  updateAvatar: async (avatar: Partial<Avatar>): Promise<Avatar> => {
    const response = await api.put<{ avatar: Avatar }>('/api/avatar', avatar);
    return response.data.avatar;
  }
};

export default api;
