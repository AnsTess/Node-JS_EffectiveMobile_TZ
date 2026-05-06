import axios from 'axios';

const server = axios.create({
  baseURL: 'http://localhost:5000',
});

server.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default server;