import apiClient from '@/api/client';
import { MESSAGE_ENDPOINTS } from '@/api/endpoints';
import { ApiResponse } from '@/constants/types';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { ChatMessage, ReactionRequest, UpdateMessageRequest } from './types';

export const fetchMessages = createAsyncThunk<
    ChatMessage[], // Kiểu dữ liệu trả về khi thành công
    { roomId: number }  // Kiểu dữ liệu của tham số đầu vào
>(
    'message/fetchMessages',
    async ({ roomId }, { rejectWithValue }) => {
        try {
            const response = await apiClient.get<ApiResponse<{ content: ChatMessage[] }>>(MESSAGE_ENDPOINTS.GET_MESSAGES(roomId));
            return response.data.data.content;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch messages');
        }
    }
);
export const editMessage = createAsyncThunk<void, { messageId: number; data: UpdateMessageRequest }>(
    'message/editMessage',
    async ({ messageId, data }, { rejectWithValue }) => {
        try {
            await apiClient.put(MESSAGE_ENDPOINTS.EDIT_MESSAGE(messageId), data);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to edit message');
        }
    }
);

export const deleteMessage = createAsyncThunk<number, number>(
    'message/deleteMessage',
    async (messageId, { rejectWithValue }) => {
        try {
            await apiClient.delete(MESSAGE_ENDPOINTS.DELETE_MESSAGE(messageId));
            return messageId;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to delete message');
        }
    }
);

export const addOrUpdateReaction = createAsyncThunk<void, { messageId: number; data: ReactionRequest }>(
    'message/addOrUpdateReaction',
    async ({ messageId, data }, { rejectWithValue }) => {
        try {
            await apiClient.post(MESSAGE_ENDPOINTS.ADD_REACTION(messageId), data);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to add reaction');
        }
    }
);

export const removeReaction = createAsyncThunk<void, number>(
    'message/removeReaction',
    async (messageId, { rejectWithValue }) => {
        try {
            await apiClient.delete(MESSAGE_ENDPOINTS.REMOVE_REACTION(messageId));
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to remove reaction');
        }
    }
);