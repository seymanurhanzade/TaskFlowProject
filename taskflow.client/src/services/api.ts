import axios from 'axios';
import { getAccessToken } from '../hooks/authStorage';


const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
}
);
api.interceptors.request.use((config) => {
    const accessToken = getAccessToken();

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});
export default api; 