import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Add a request interceptor to include the auth token
API.interceptors.request.use((config) => {
    const userString = localStorage.getItem('appointment_user');
    if (userString) {
        const user = JSON.parse(userString);
        if (user.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default API;