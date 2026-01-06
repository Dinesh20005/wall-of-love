import axios from 'axios';

const API_BASE_URL = '/api';

export const reviewsAPI = {
  getAll: (params) => axios.get(`${API_BASE_URL}/reviews`, { params }),
  getFeatured: () => axios.get(`${API_BASE_URL}/reviews/featured`),
  getStats: () => axios.get(`${API_BASE_URL}/reviews/stats`),
  create: (data) => axios.post(`${API_BASE_URL}/reviews`, data),
  markHelpful: (id) => axios.post(`${API_BASE_URL}/reviews/${id}/helpful`),
  incrementView: (id) => axios.post(`${API_BASE_URL}/reviews/${id}/view`)
};