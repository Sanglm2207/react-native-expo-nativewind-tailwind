export const API_BASE_URL = 'http://localhost:8080/api/v1';

export const AUTH_ENDPOINTS = {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh',
    LOGOUT: '/auth/logout',
};

export const USER_ENDPOINTS = {
    GET_MY_PROFILE: '/users/me',
    UPDATE_MY_PROFILE: '/users/me',
    // Admin endpoints
    GET_ALL_USERS: '/users',
    CREATE_USER: '/users',
    GET_USER_BY_ID: (id: number) => `/users/${id}`,
    UPDATE_USER: (id: number) => `/users/${id}`,
    DELETE_USER: (id: number) => `/users/${id}`,
};

export const ROOM_ENDPOINTS = {
    GET_MY_ROOMS: '/chat-rooms',
    CREATE_ROOM: '/chat-rooms',
    GET_ROOM_DETAILS: (roomId: number) => `/chat-rooms/${roomId}`,
    UPDATE_ROOM: (roomId: number) => `/chat-rooms/${roomId}`,
    DELETE_ROOM: (roomId: number) => `/chat-rooms/${roomId}`,
    GET_FAVOURITE_ROOMS: '/chat-rooms/favourites',
    ADD_FAVOURITE: (roomId: number) => `/chat-rooms/${roomId}/favourite`,
    REMOVE_FAVOURITE: (roomId: number) => `/chat-rooms/${roomId}/favourite`,
    SEARCH_ROOMS: (query: string) => `/chat-rooms/search?name=${query}`,
};

export const MESSAGE_ENDPOINTS = {
    // Lấy tin nhắn của một phòng 
    GET_MESSAGES: (roomId: number) => `/chat-rooms/${roomId}/messages`,

    // Sửa một tin nhắn
    EDIT_MESSAGE: (messageId: number) => `/messages/${messageId}`,

    // Xóa một tin nhắn
    DELETE_MESSAGE: (messageId: number) => `/messages/${messageId}`,

    // Thêm/Cập nhật reaction
    ADD_REACTION: (messageId: number) => `/messages/${messageId}/reactions`,

    // Xóa reaction
    REMOVE_REACTION: (messageId: number) => `/messages/${messageId}/reactions`,

    // Tìm kiếm tin nhắn
    SEARCH_MESSAGES: (query: string) => `/messages/search?content=${query}`,
};