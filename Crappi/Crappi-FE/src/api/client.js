import axios from "axios";
import { useAuthStore } from "@/stores/auth.store";
const apiClient = axios.create({
    baseURL: typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE_URL
        ? import.meta.env.VITE_API_BASE_URL
        : "http://localhost:3000",
    headers: {
        "Content-Type": "application/json",
    },
});
apiClient.interceptors.request.use((config) => {
    const authStore = useAuthStore();
    const token = authStore.token;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});
apiClient.interceptors.response.use((response) => {
    return response;
}, (error) => {
    if (error.response?.status === 401) {
        const authStore = useAuthStore();
        authStore.logout();
    }
    return Promise.reject(error);
});
export default apiClient;
