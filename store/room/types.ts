import { ChatMessage } from "../message";

export type Role = 'USER' | 'ADMIN';
export type ChatRoomType = 'DIRECT' | 'GROUP';
export type ChatRoomRole = 'OWNER' | 'ADMIN' | 'MEMBER';


export type CreateRoomRequest = {
    name?: string | null; // name có thể null cho chat 1-1
    memberIds: number[];
};

export type UpdateRoomRequest = {
    name: string;
    avatarUrl?: string;
};

export type ChatRoomDto = {
    id: number;
    name: string;
    type: ChatRoomType;
    ownerUsername: string;
    createdAt: string;
};

export type ChatRoomInfo = {
    id: number;
    name: string;
    roomAvatarUrl: string;
    type: ChatRoomType;
    memberUsernames: string[];
    lastMessage: ChatMessage | null;
    unreadCountBySender: Record<string, number>;
    unreadCount: number;
};

export interface RoomState {
    chatRooms: ChatRoomInfo[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}