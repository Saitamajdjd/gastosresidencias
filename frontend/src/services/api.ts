import axios from 'axios';

// Base URL da API backend. Em desenvolvimento aponta para o servidor .NET local.
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export default api;
