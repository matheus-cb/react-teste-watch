import axios from 'axios';
import { SportPage, Shelf } from '../sdui/types';

const api = axios.create({
  baseURL: 'https://simple-test-api-s02c.onrender.com',
  timeout: 15000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('[API Error]', {
      status: error.response?.status,
      message: error.message,
    });
    return Promise.reject(error);
  }
);

export async function fetchShelves(page: SportPage): Promise<Shelf[]> {
  const response = await api.get<Shelf[]>('/shelves', {
    params: { page },
  });
  return response.data;
}
