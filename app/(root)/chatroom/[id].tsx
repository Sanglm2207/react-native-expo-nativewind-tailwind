import { sendMessage } from '@/services/WebSocketService';
import { AppDispatch, RootState } from '@/store';
import { ChatMessage } from '@/store/message';
import { fetchMessages } from '@/store/message/actions';
import { addMessage, clearMessages } from '@/store/message/reducers';
import { selectAllMessages, selectMessageStatus } from '@/store/message/selectors';
import { selectAllChatRooms } from '@/store/room/selectors';
import { selectUserProfile } from '@/store/user/selectors';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

// --- COMPONENTS ---
const MessageBubble = ({ item, currentUsername }: { item: ChatMessage; currentUsername: string | undefined }) => {
    if (item.type === 'SYSTEM') {
        return (
            <View className="items-center my-2">
                <Text className="text-text-secondary text-xs px-3 py-1 bg-primary rounded-full">{item.content}</Text>
            </View>
        );
    }

    const isMyMessage = item.sender.username === currentUsername;
    const bubbleStyle = isMyMessage ? 'bg-accent-blue self-end' : 'bg-primary self-start';

    return (
        <View className={`flex-row items-end my-1.5 w-full ${isMyMessage ? 'justify-end' : 'justify-start'}`}>
            {!isMyMessage && <Image source={{ uri: `https://i.pravatar.cc/150?u=${item.sender.username}` }} className="w-8 h-8 rounded-full mr-2 self-start" />}
            <View className={`max-w-[75%] p-3 rounded-2xl ${bubbleStyle}`}>
                <Text className="text-text-main">{item.content}</Text>
            </View>
        </View>
    );
};

// --- MAIN SCREEN ---
export default function ChatRoomScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();

    const wsStatus = useSelector((state: RootState) => state.auth.wsStatus);
    const isWsConnected = wsStatus === 'connected';

    const roomId = Number(id);
    const [messageContent, setMessageContent] = useState('');

    // Lấy dữ liệu từ Redux
    const currentUser = useSelector(selectUserProfile);
    const messages = useSelector(selectAllMessages);
    const messageStatus = useSelector(selectMessageStatus);
    const chatRooms = useSelector(selectAllChatRooms);

    // Tìm thông tin phòng chat hiện tại từ danh sách
    const currentRoom = useMemo(() => chatRooms.find(room => room.id === roomId), [chatRooms, roomId]);

    // Fetch tin nhắn cũ và dọn dẹp khi thoát
    useEffect(() => {
        if (roomId) {
            dispatch(fetchMessages({ roomId }));
        }

        // Cleanup function: dọn dẹp tin nhắn của phòng cũ khi thoát
        return () => {
            dispatch(clearMessages());
        };
    }, [roomId, dispatch]);

    //TODO: Lắng nghe tin nhắn từ WebSocket (Cần thêm logic này vào WebSocketService)
    useEffect(() => {
        const handleNewMessage = (newMessage: ChatMessage) => {
            if (newMessage.roomId === roomId) {
                dispatch(addMessage(newMessage));
            }
        };

        // Giả sử WebSocketService có một cơ chế để đăng ký listener
        // wsService.on('newMessage', handleNewMessage);

        // return () => {
        //     wsService.off('newMessage', handleNewMessage);
        // };
    }, [roomId, dispatch]);


    const handleSendMessage = () => {
        if (!messageContent.trim() || !isWsConnected) {
            console.log("Cannot send message. WS Connected:", isWsConnected);
            return;
        }

        const payload = {
            content: messageContent,
            type: 'TEXT',
        };

        sendMessage({
            type: 'CHAT',
            roomId: roomId,
            payload: payload
        });

        setMessageContent('');
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : -100} // Tinh chỉnh cho Android
            >
                {/* Custom Header - Hiển thị dữ liệu động */}
                <View className="flex-row items-center p-3 border-b border-primary">
                    <TouchableOpacity onPress={() => router.back()} className="p-1">
                        <Feather name="chevron-left" size={28} color="white" />
                    </TouchableOpacity>
                    {currentRoom && (
                        <>
                            <Image source={{ uri: currentRoom.roomAvatarUrl }} className="w-10 h-10 rounded-full ml-2" />
                            <TouchableOpacity onPress={() => router.push(`/chatroom/${id}/settings`)} className="ml-3 flex-1">
                                <Text className="text-text-main font-bold text-base">{currentRoom.name}</Text>
                                <Text className="text-text-secondary text-sm">{currentRoom.memberUsernames.join(', ')}</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>

                {/* Message List */}
                {messageStatus === 'loading' ? (
                    <ActivityIndicator size="large" className="flex-1" />
                ) : (
                    <FlatList
                        data={messages}
                        renderItem={({ item }) => <MessageBubble item={item} currentUsername={currentUser?.username} />}
                        keyExtractor={(item) => item.id.toString()}
                        className="px-4 flex-1"
                        inverted
                    />
                )}


                {/* Message Input - Đã đơn giản hóa, bạn có thể tích hợp lại logic voice sau */}
                <View className="flex-row items-center bg-primary p-2 mx-3 mb-2 rounded-full space-x-2">
                    <TouchableOpacity className="w-9 h-9 bg-accent-green rounded-full justify-center items-center">
                        <Feather name="camera" size={18} color="white" />
                    </TouchableOpacity>
                    <TextInput
                        placeholder="Write"
                        placeholderTextColor="#8A8A8E"
                        className="flex-1 text-white text-base h-9"
                        value={messageContent}
                        onChangeText={setMessageContent}
                    />
                    {messageContent.length > 0 ? (
                        <TouchableOpacity
                            onPress={handleSendMessage}
                            // Vô hiệu hóa nút nếu WS chưa kết nối
                            disabled={!isWsConnected}
                            // Thay đổi style khi bị vô hiệu hóa
                            className={`w-9 h-9 rounded-full justify-center items-center ${isWsConnected ? 'bg-accent-blue' : 'bg-gray-500'}`}
                        >
                            <Feather name="arrow-up" size={20} color="white" />
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity className="p-2">
                            <Feather name="mic" size={20} color="#8A8A8E" />
                        </TouchableOpacity>
                    )}
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}