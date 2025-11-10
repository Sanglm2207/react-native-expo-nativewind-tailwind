export type ChatMessage = {
    id: number;
    roomId: number;
    sender: Sender;
    content: string;
    timestamp: string; // ISO String
    file: any | null; // Cần định nghĩa SharedFileDto sau
    reactions: Reaction[];
    repliedTo: RepliedMessageInfo | null;
    type: 'TEXT' | 'IMAGE' | 'FILE' | 'VOICE' | 'VIDEO' | 'SYSTEM';

};

export type UpdateMessageRequest = {
    content: string;
};

export type ReactionType = 'LIKE' | 'LOVE' | 'HAHA' | 'WOW' | 'SAD' | 'ANGRY'; // Ví dụ

export type ReactionRequest = {
    reactionType: ReactionType;
};

export type Sender = {
    id: number;
    username: string;
    avatarUrl?: string; // Giả sử có avatar
};

export type Reaction = {
    id: number;
    reactionType: ReactionType;
    user: {
        id: number;
        username: string;
    };
};

export type RepliedMessageInfo = {
    id: number;
    senderUsername: string;
    content: string;
};


export interface MessageState {
    messages: ChatMessage[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}