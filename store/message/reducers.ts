import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { deleteMessage, fetchMessages } from './actions';
import { ChatMessage, MessageState, Reaction } from './types';

const initialState: MessageState = {
    messages: [],
    status: 'idle',
    error: null,
};

const messageSlice = createSlice({
    name: 'message',
    initialState,
    reducers: {
        addMessage: (state, action: PayloadAction<ChatMessage>) => {
            // Tránh thêm tin nhắn trùng lặp
            if (!state.messages.find(msg => msg.id === action.payload.id)) {
                state.messages.unshift(action.payload);
            }
        },
        // Cập nhật nội dung tin nhắn đã được chỉnh sửa
        updateMessageContent: (state, action: PayloadAction<{ messageId: number; newContent: string }>) => {
            const msg = state.messages.find(m => m.id === action.payload.messageId);
            if (msg) {
                msg.content = action.payload.newContent;
            }
        },
        // Xóa một tin nhắn khỏi danh sách
        removeMessage: (state, action: PayloadAction<{ messageId: number }>) => {
            state.messages = state.messages.filter(msg => msg.id !== action.payload.messageId);
        },
        // Cập nhật reactions cho một tin nhắn
        updateMessageReactions: (state, action: PayloadAction<{ messageId: number; reactions: Reaction[] }>) => {
            const msg = state.messages.find(m => m.id === action.payload.messageId);
            if (msg) {
                msg.reactions = action.payload.reactions;
            }
        },
        clearMessages: (state) => {
            state.messages = [];
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMessages.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchMessages.fulfilled, (state, action: PayloadAction<ChatMessage[]>) => {
                state.status = 'succeeded';
                state.messages = action.payload;
            })
            .addCase(fetchMessages.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload as string;
            })
            .addCase(deleteMessage.fulfilled, (state, action: PayloadAction<number>) => {
                state.messages = state.messages.filter(msg => msg.id !== action.payload);
            });
    },
});

export const { addMessage, updateMessageContent, removeMessage, updateMessageReactions, clearMessages } = messageSlice.actions;
export default messageSlice.reducer;