import apiClient from '@/api/client';
import { USER_ENDPOINTS } from '@/api/endpoints';
import { ApiResponse } from '@/constants/types';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { CreateUserRequest, UpdateProfileRequest, UpdateUserRequest, User } from './types';

// ===================================================================
// ===== ACTIONS CHO NGƯỜI DÙNG THƯỜNG (current user) ==============
// ===================================================================

/**
 * Lấy thông tin cá nhân của người dùng đang đăng nhập.
 */
export const getMyProfile = createAsyncThunk<User>(
    'user/getMyProfile',
    async (_, { rejectWithValue }) => {
        try {
            const response = await apiClient.get<ApiResponse<User>>(USER_ENDPOINTS.GET_MY_PROFILE);
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile');
        }
    }
);

/**
 * Cập nhật thông tin cá nhân của người dùng đang đăng nhập.
 */
export const updateMyProfile = createAsyncThunk<void, UpdateProfileRequest>(
    'user/updateMyProfile',
    async (profileData, { rejectWithValue, dispatch }) => {
        try {
            await apiClient.put(USER_ENDPOINTS.UPDATE_MY_PROFILE, profileData);
            // Sau khi cập nhật thành công, gọi lại getMyProfile để lấy dữ liệu mới nhất
            dispatch(getMyProfile());
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to update profile');
        }
    }
);

// ===================================================================
// ===== ACTIONS CHO ADMIN ==========================================
// ===================================================================

/**
 * [Admin] Lấy danh sách tất cả người dùng (có phân trang).
 */
export const fetchAllUsers = createAsyncThunk<User[]>(
    'user/fetchAllUsers',
    async (_, { rejectWithValue }) => {
        try {
            // Lưu ý: Backend trả về PageResponse, ta chỉ lấy content cho đơn giản
            const response = await apiClient.get<ApiResponse<{ content: User[] }>>(USER_ENDPOINTS.GET_ALL_USERS);
            return response.data.data.content;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch users');
        }
    }
);

/**
 * [Admin] Tạo một người dùng mới.
 */
export const createUser = createAsyncThunk<User, CreateUserRequest>(
    'user/createUser',
    async (userData, { rejectWithValue }) => {
        try {
            const response = await apiClient.post<ApiResponse<User>>(USER_ENDPOINTS.CREATE_USER, userData);
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to create user');
        }
    }
);

/**
 * [Admin] Cập nhật thông tin một người dùng bằng ID.
 */
export const updateUser = createAsyncThunk<User, { id: number; data: UpdateUserRequest }>(
    'user/updateUser',
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await apiClient.put<ApiResponse<User>>(USER_ENDPOINTS.UPDATE_USER(id), data);
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to update user');
        }
    }
);

/**
 * [Admin] Xóa một người dùng bằng ID.
 */
export const deleteUser = createAsyncThunk<number, number>( // Trả về ID của user đã xóa
    'user/deleteUser',
    async (id, { rejectWithValue }) => {
        try {
            await apiClient.delete(USER_ENDPOINTS.DELETE_USER(id));
            return id;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to delete user');
        }
    }
);