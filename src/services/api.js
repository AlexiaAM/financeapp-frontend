import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
});

// Automatically attach the token to every request
//interceptors: adding Authorization: Bearer ... to every single request
api.interceptors.request.use((config) => {
    //localstorage: store token after login
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;