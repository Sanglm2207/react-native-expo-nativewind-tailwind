export type ApiResponse<T> = {
    data: T;
    message: string;
    success: boolean;
};

export type WebSocketMessageType =
    | 'JOIN'
    | 'CHAT'
    | 'TYPING_START'
    | 'TYPING_STOP'
    | 'MESSAGE_READ'
    | 'USER_ONLINE'
    | 'USER_OFFLINE'
    | 'SYSTEM';

// Dựa trên ChatPayloadDto (dữ liệu gửi đi trong tin nhắn CHAT)
export type ChatPayload = {
    content: string;
    type: 'TEXT' | 'IMAGE' | 'FILE' | 'VOICE' | 'VIDEO'; // Giống ChatMessage type
    // Thêm các trường khác nếu cần, ví dụ: file_key, reply_to_message_id
};

// Dựa trên WebSocketMessageDto
export type WebSocketMessageDto = {
    type: WebSocketMessageType;
    roomId: number;
    payload: any; // Payload có thể là ChatMessage, string, TypingIndicatorDto, etc.
};