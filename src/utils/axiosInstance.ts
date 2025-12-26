import axios from 'axios';
import { API_URL } from './constants';

// Instancia para peticiones públicas
export const publicAxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Instancia para peticiones protegidas
export const protectedAxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false, // En React Native no se usan cookies, se usan headers
});

export default protectedAxiosInstance;
