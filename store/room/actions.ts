import apiClient from '@/api/client';
import { ROOM_ENDPOINTS } from '@/api/endpoints';
import { ApiResponse } from '@/constants/types';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { ChatRoomDto, ChatRoomInfo, CreateRoomRequest, UpdateRoomRequest } from './types';

/**
 * Lấy danh sách tất cả các phòng chat của người dùng hiện tại.
 */
export const getMyChatRooms = createAsyncThunk<ChatRoomInfo[]>(
    'room/getMyChatRooms',
    async (_, { rejectWithValue }) => {
        try {
            const response = await apiClient.get<ApiResponse<ChatRoomInfo[]>>(ROOM_ENDPOINTS.GET_MY_ROOMS);
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch chat rooms');
        }
    }
);

export const createChatRoom = createAsyncThunk<ChatRoomDto, CreateRoomRequest>(
    'room/createChatRoom',
    async (requestData, { rejectWithValue, dispatch }) => {
        try {
            const response = await apiClient.post<ApiResponse<ChatRoomDto>>(ROOM_ENDPOINTS.CREATE_ROOM, requestData);
            dispatch(getMyChatRooms());
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to create room');
        }
    }
);

export const updateRoom = createAsyncThunk<ChatRoomDto, { roomId: number; data: UpdateRoomRequest }>(
    'room/updateRoom',
    async ({ roomId, data }, { rejectWithValue, dispatch }) => {
        try {
            const response = await apiClient.put<ApiResponse<ChatRoomDto>>(ROOM_ENDPOINTS.UPDATE_ROOM(roomId), data);
            dispatch(getMyChatRooms());
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to update room');
        }
    }
);

export const deleteRoom = createAsyncThunk<number, number>(
    'room/deleteRoom',
    async (roomId, { rejectWithValue }) => {
        try {
            await apiClient.delete(ROOM_ENDPOINTS.DELETE_ROOM(roomId));
            return roomId;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to delete room');
        }
    }
);

export const addRoomToFavourites = createAsyncThunk<void, number>(
    'room/addRoomToFavourites',
    async (roomId, { rejectWithValue }) => {
        try {
            await apiClient.post(ROOM_ENDPOINTS.ADD_FAVOURITE(roomId));
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to add to favourites');
        }
    }
);

export const removeRoomFromFavourites = createAsyncThunk<void, number>(
    'room/removeRoomFromFavourites',
    async (roomId, { rejectWithValue }) => {
        try {
            await apiClient.delete(ROOM_ENDPOINTS.REMOVE_FAVOURITE(roomId));
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to remove from favourites');
        }
    }
);