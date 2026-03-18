import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const register = (data: { username: string; email: string; password: string }) =>
  API.post('/auth/register', data);
export const login = (data: { email: string; password: string }) =>
  API.post('/auth/login', data);

// Tasks
export const getTasks = () => API.get('/tasks');
export const createTask = (data: { title: string; description?: string; priority: string; deadline?: string }) =>
  API.post('/tasks', data);
export const updateTask = (id: string, data: any) => API.put(`/tasks/${id}`, data);
export const deleteTask = (id: string) => API.delete(`/tasks/${id}`);

// Gamification
export const getLeaderboard = () => API.get('/gamification/leaderboard');

// AI
export const summarizeNotes = (notes: string) => API.post('/ai/summarize', { notes });
export const solveDoubt = (question: string, context?: string) =>
  API.post('/ai/doubt', { question, context });
export const enrichTopic = (topic: string) => API.post('/ai/enrich', { topic });
export const autoSchedule = (pendingTasks: any[]) => API.post('/ai/schedule', { pendingTasks });

export default API;
