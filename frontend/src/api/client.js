import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
});

export async function fetchPageContent() {
  const { data } = await api.get('/page-content/');
  return data;
}

export async function submitContactMessage(payload) {
  const { data } = await api.post('/contact/', payload);
  return data;
}
