// src/api/axios.js
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080', // Your friend's Java Spring Boot URL
});

// Automatically attach token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    // Don't send token for public endpoints to avoid backend JWT filter 403 errors on invalid tokens
    if (token && !config.url?.startsWith('/public')) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Automatically log out on 401 Unauthorized (except when trying to log in)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401 && error.config.url !== '/public/login') {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;