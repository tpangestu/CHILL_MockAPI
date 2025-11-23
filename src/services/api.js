import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const getMovie = () => api.get('/moviesData');
export const createMovie = (data) => api.post('/moviesData', data);
export const updateMovie = (id, data) => api.put(`/moviesData/${id}`, data);
export const deleteMovie = (id) => api.delete(`/moviesData/${id}`);