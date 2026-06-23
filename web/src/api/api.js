import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 60000,
});

export const makeRequest = async (message) => {
  const { data } = await api.post('/prompt', message);

  return data;
}
