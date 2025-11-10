import { RootState } from '..';

export const selectAllChatRooms = (state: RootState) => state.room.chatRooms;
export const selectRoomStatus = (state: RootState) => state.room.status;
export const selectRoomError = (state: RootState) => state.room.error;
