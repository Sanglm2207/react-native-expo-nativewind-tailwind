import apiClient from '@/api/client';
import { AUTH_ENDPOINTS } from '@/api/endpoints';
import { ApiResponse } from '@/constants/types';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { AuthResponse, LoginRequest, RegisterRequest } from './types';

// Async thunk cho việc đăng nhập
export const loginUser = createAsyncThunk<AuthResponse, LoginRequest>(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await apiClient.post<ApiResponse<AuthResponse>>(AUTH_ENDPOINTS.LOGIN, credentials);
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'Login failed');
        }
    }
);

// Async thunk cho việc đăng ký
export const registerUser = createAsyncThunk<void, RegisterRequest>(
    'auth/register',
    async (userData, { rejectWithValue }) => {
        try {
            await apiClient.post(AUTH_ENDPOINTS.REGISTER, userData);
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'Registration failed');
        }
    }
);