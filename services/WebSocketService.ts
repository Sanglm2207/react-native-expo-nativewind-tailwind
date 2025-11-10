import { WebSocketMessageDto } from '@/constants/types';
import { AppStore } from '@/store';
import { setWsStatus } from '@/store/auth';
import { ChatMessage, addMessage } from '@/store/message';
import { updateRoomLastMessage } from '@/store/room';

let store: AppStore;
let webSocket: WebSocket | null = null;

const WEBSOCKET_URL = 'ws://42.112.210.84:8080/ws/chat';

export const injectStore = (_store: AppStore) => {
    store = _store;
};

export const connectWebSocket = () => {
    const accessToken = store.getState().auth.accessToken;
    if (!accessToken) {
        console.error("WebSocket: No access token found.");
        return;
    }
    if (webSocket && (webSocket.readyState === WebSocket.OPEN || webSocket.readyState === WebSocket.CONNECTING)) {
        console.log("WebSocket is already connected or connecting.");
        return;
    }

    if (webSocket && (webSocket.readyState === WebSocket.OPEN || webSocket.readyState === WebSocket.CONNECTING)) {
        return;
    }

    store.dispatch(setWsStatus('connecting'));

    webSocket = new WebSocket(`${WEBSOCKET_URL}?token=${accessToken}`);

    webSocket.onopen = () => {
        console.log("WebSocket connection established.");
        store.dispatch(setWsStatus('connected'));
        const rooms = store.getState().room.chatRooms;
        rooms.forEach(room => {
            sendMessage({ type: 'JOIN', roomId: room.id, payload: null });
        });
    };

    webSocket.onmessage = (event) => {
        try {
            const wsMessage = JSON.parse(event.data) as WebSocketMessageDto;
            console.log("WebSocket message received:", wsMessage.type, wsMessage.payload);

            // Phân loại và dispatch action tương ứng
            switch (wsMessage.type) {
                case 'CHAT': {
                    const newMessage = wsMessage.payload as ChatMessage;

                    // 1. Cập nhật slice 'message' nếu người dùng đang ở trong phòng chat đó
                    const currentRoomId = store.getState().message.messages[0]?.roomId; // Lấy roomId từ tin nhắn đầu tiên
                    if (currentRoomId === newMessage.roomId) {
                        store.dispatch(addMessage(newMessage));
                    }

                    // 2. Cập nhật slice 'room' để cập nhật lastMessage và unreadCount
                    const currentUser = store.getState().user.profile;
                    const unreadCount = store.getState().room.chatRooms.find(r => r.id === newMessage.roomId)?.unreadCount ?? 0;

                    // Chỉ tăng unreadCount nếu người gửi không phải là mình
                    const newUnreadCount = newMessage.sender.username !== currentUser?.username ? unreadCount + 1 : unreadCount;

                    store.dispatch(updateRoomLastMessage({
                        roomId: newMessage.roomId,
                        message: newMessage,
                        unreadCount: newUnreadCount
                    }));
                    break;
                }
                case 'USER_ONLINE':
                case 'USER_OFFLINE':
                    //     store.dispatch(updateUserPresence(...));
                    console.log(`User presence update:`, wsMessage.payload);
                    break;

                default:
                    break;
            }
        } catch (e) {
            console.error("Error parsing WebSocket message:", e);
        }
    };

    webSocket.onerror = (error) => {
        // Event type does not include 'message'; safely log the event and message if present
        console.error("WebSocket error:", (error as any)?.message ?? error);
    };

    webSocket.onclose = (event) => {
        console.log("WebSocket connection closed:", event.code, event.reason);
        store.dispatch(setWsStatus('disconnected'));
        webSocket = null;
    };
};

export const disconnectWebSocket = () => {
    if (webSocket) {
        webSocket.close();
    }
};

export const sendMessage = (message: Omit<WebSocketMessageDto, 'payload'> & { payload: any }) => {
    if (webSocket && webSocket.readyState === WebSocket.OPEN) {
        webSocket.send(JSON.stringify(message));
    } else {
        console.error("WebSocket is not connected. Message not sent:", message);
    }
};