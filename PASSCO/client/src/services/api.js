import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('htu-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = (data) => client.post('/auth/login', data);
export const registerUser = (data) => client.post('/auth/register', data);
export const fetchQuestions = (params) => client.get('/questions', { params });
export const fetchQuestion = (id) => client.get(`/questions/${id}`);
export const postComment = (id, data) => client.post(`/questions/${id}/comment`, data);
export const bookmarkQuestion = (id) => client.post(`/questions/${id}/bookmark`);
export const getBookmarks = () => client.get('/questions/bookmarks/list');
export const recordDownload = (id) => client.post(`/questions/${id}/download`);
export const uploadQuestion = (formData) => client.post('/admin/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getAdminQuestions = () => client.get('/admin/questions');
export const getAnalytics = () => client.get('/admin/analytics');
export const updateQuestion = (id, data) => client.put(`/admin/questions/${id}`, data);
export const deleteQuestion = (id) => client.delete(`/admin/questions/${id}`);
