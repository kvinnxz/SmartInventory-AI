import axios from 'axios';

const api = axios.create({
  // import.meta.env.VITE_API_URL tomará "http://localhost:5123" del .env.local
  baseURL: import.meta.env.VITE_API_URL + '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;