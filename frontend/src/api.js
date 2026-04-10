import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);
export const getPosts = () => API.get('/posts');
export const createPost = (data) => API.post('/posts', data);
export const likePost = (id) => API.put(`/posts/${id}/like`);
export const commentPost = (id, text) => API.post(`/posts/${id}/comment`, { text });
export const getProfile = (id) => API.get(`/users/${id}`);
export const followUser = (id) => API.put(`/users/${id}/follow`);