import { ApiResponse } from '@/constants/types';
import { AppStore } from '@/store';
import { AuthResponse } from '@/store/auth';
import { logout, refreshTokenSuccess } from '@/store/auth/reducers';
import axios, { AxiosError } from 'axios';
import apiClient from './client';
import { API_BASE_URL, AUTH_ENDPOINTS } from './endpoints';

let isRefreshing = false;
let failedQueue: Array<{ resolve: (token: string) => void; reject: (error: AxiosError) => void; }> = [];

const processQueue = (error: AxiosError | null, token: string | null = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token!);
        }
    });
    failedQueue = [];
};

// Hàm này sẽ được gọi từ store/index.ts, sau khi store đã được tạo
export const setupInterceptors = (store: AppStore) => {
    //  Gắn token vào request
    apiClient.interceptors.request.use(
        (config) => {
            const token = store.getState().auth.accessToken;
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    // Xử lý refresh token
    apiClient.interceptors.response.use(
        (response) => response,
        async (error: AxiosError) => {
            const originalRequest = error.config as any;

            if (error.response?.status === 401 && !originalRequest._retry) {
                if (isRefreshing) {
                    return new Promise((resolve, reject) => {
                        failedQueue.push({ resolve, reject });
                    }).then(token => {
                        originalRequest.headers['Authorization'] = 'Bearer ' + token;
                        return apiClient(originalRequest);
                    });
                }

                originalRequest._retry = true;
                isRefreshing = true;

                const refreshToken = store.getState().auth.refreshToken;
                if (!refreshToken) {
                    store.dispatch(logout());
                    return Promise.reject(error);
                }

                try {
                    const { data } = await axios.post<ApiResponse<AuthResponse>>(`${API_BASE_URL}${AUTH_ENDPOINTS.REFRESH_TOKEN}`, { refreshToken });
                    store.dispatch(refreshTokenSuccess(data.data));
                    apiClient.defaults.headers.common['Authorization'] = `Bearer ${data.data.accessToken}`;
                    originalRequest.headers['Authorization'] = `Bearer ${data.data.accessToken}`;
                    processQueue(null, data.data.accessToken);
                    return apiClient(originalRequest);
                } catch (refreshError: any) {
                    processQueue(refreshError, null);
                    store.dispatch(logout());
                    return Promise.reject(refreshError);
                } finally {
                    isRefreshing = false;
                }
            }
            return Promise.reject(error);
        }
    );
};