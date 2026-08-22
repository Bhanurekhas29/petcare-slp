<<<<<<< HEAD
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
=======
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

export default api;
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
