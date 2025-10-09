import axios from "axios";

// Define base configuration
const config = {
    baseURL: "http://82.180.144.250:8000/api",
    timeout: 6000,
};

// Create axios instance
export const AxiosInstance = axios.create(config);

// Add request interceptor
AxiosInstance.interceptors.request.use(
    (config) => {
        // Add auth token if exists
        const token = localStorage.getItem('token');
        
        // Handle FormData requests differently
        if (config.data instanceof FormData) {
            config.headers['Content-Type'] = 'multipart/form-data';
        }
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Add response interceptor
AxiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const customError = {
            message: error.response?.data?.message || 'An unexpected error occurred',
            status: error.response?.status,
            data: error.response?.data
        };

        switch (error.response?.status) {
            case 401:
                customError.message = 'this is error 401 though i dont remeber what it means.';
                break;
            case 403:
                customError.message = 'You do not have permission to perform this action';
                break;
            case 404:
                customError.message = 'Resource not found';
                break;
            case 500:
                customError.message = 'Server error. Please try again later';
                break;
            default:
                break;
        }

        return Promise.reject(customError);
    }
);
