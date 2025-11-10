import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ChatMessage } from '../message';
import { deleteRoom, getMyChatRooms } from './actions';
import { ChatRoomInfo, RoomState } from './types';

const initialState: RoomState = {
    chatRooms: [],
    status: 'idle',
    error: null,
};

const roomSlice = createSlice({
    name: 'room',
    initialState,
    reducers: {
        updateRoomLastMessage: (state, action: PayloadAction<{ roomId: number; message: ChatMessage; unreadCount: number }>) => {
            const { roomId, message, unreadCount } = action.payload;
            const room = state.chatRooms.find(r => r.id === roomId);
            if (room) {
                room.lastMessage = message;
                room.unreadCount = unreadCount;

                // Đưa phòng này lên đầu danh sách
                state.chatRooms = [room, ...state.chatRooms.filter(r => r.id !== roomId)];
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getMyChatRooms.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(getMyChatRooms.fulfilled, (state, action: PayloadAction<ChatRoomInfo[]>) => {
                state.status = 'succeeded';
                state.chatRooms = action.payload;
            })
            .addCase(getMyChatRooms.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload as string;
            })
            .addCase(deleteRoom.fulfilled, (state, action: PayloadAction<number>) => {
                state.chatRooms = state.chatRooms.filter(room => room.id !== action.payload);
            });
    },
});

export const { updateRoomLastMessage } = roomSlice.actions;
export default roomSlice.reducer;