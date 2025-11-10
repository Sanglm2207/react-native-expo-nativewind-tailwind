import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Animated, Easing, FlatList, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- MOCK DATA ---
const messages = [
    { id: '1', type: 'message', text: 'I commented on Figma...', sender: 'other', time: '1 FEB 12:00', avatar: 'https://i.pravatar.cc/150?u=maciej' },
    { id: '2', type: 'message', text: 'I am in a process of designing some...', sender: 'me', time: '08:12' },
    { id: '3', type: 'message', text: 'Next month?', sender: 'other', avatar: 'https://i.pravatar.cc/150?u=maciej' },
    { id: '4', type: 'message', text: '?', sender: 'other', avatar: 'https://i.pravatar.cc/150?u=maciej' },
    { id: '5', type: 'message', text: 'I am almost finish...', sender: 'me', time: '08:12' },
    { id: '6', type: 'message', text: 'maciej.kowalski@email.com', sender: 'other', avatar: 'https://i.pravatar.cc/150?u=maciej', isEmail: true, time: '08:43' },
    { id: '7', type: 'system', text: '3 MAR 13:34', time: '' },
    { id: '8', type: 'system', text: 'Anybody affected by coronavirus? 👑' },
    { id: '9', type: 'message', text: 'This is our new manager. She will join chat. Her name is Ola.', sender: 'other', avatar: 'https://i.pravatar.cc/150?u=manager' },
    { id: '10', type: 'message', text: 'Hello everybody! I\'m Ola. 👋', sender: 'ola', avatar: 'https://i.pravatar.cc/150?u=ola' },
].reverse();

// --- COMPONENTS ---
const MessageBubble = ({ item }: { item: (typeof messages)[0] }) => {
    if (item.type === 'system') {
        return (
            <View className="items-center my-2">
                <Text className="text-text-secondary text-xs px-3 py-1 bg-primary rounded-full">{item.text}</Text>
            </View>
        );
    }

    const isMyMessage = item.sender === 'me';
    const bubbleStyle = isMyMessage ? 'bg-accent-blue self-end' : 'bg-primary self-start';
    const textStyle = item.isEmail ? 'text-yellow-400 underline' : 'text-text-main';

    return (
        <View className={`flex-row items-end my-1.5 w-full ${isMyMessage ? 'justify-end' : 'justify-start'}`}>
            {!isMyMessage && <Image source={{ uri: item.avatar }} className="w-8 h-8 rounded-full mr-2" />}
            <View className={`max-w-[75%] p-3 rounded-2xl ${bubbleStyle}`}>
                <Text className={textStyle}>{item.text}</Text>
            </View>
        </View>
    );
};

// --- MAIN SCREEN ---
export default function ChatRoomScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    type InputMode = 'text' | 'voice';
    const [mode, setMode] = useState<InputMode>('text');
    const [message, setMessage] = useState('');

    // State cho hiệu ứng ghi âm (dùng Reanimated)
    const recordingProgress = useSharedValue(0);

    const animatedRecordingStyle = useAnimatedStyle(() => {
        return {
            width: `${recordingProgress.value * 100}%`,
        };
    });

    // Hàm xử lý các hành động
    const handleSendMessage = () => {
        console.log('Sending message:', message);
        setMessage('');
    };

    const handleStartRecording = () => {
        setMode('voice');
        console.log('Starting recording...');
        // Bắt đầu animation
        recordingProgress.value = withTiming(1, { duration: 10000, easing: Easing.linear }); // Giả lập ghi âm 10s
    };

    const handleStopRecording = () => {
        console.log('Stopping and sending voice message...');
        recordingProgress.value = 0; // Reset animation
        setMode('text');
    };

    const handleCancelRecording = () => {
        console.log('Cancelling recording...');
        recordingProgress.value = 0; // Reset animation
        setMode('text');
    };
    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
                keyboardVerticalOffset={0}
            >
                {/* Custom Header */}
                <View className="flex-row items-center p-3">
                    <TouchableOpacity onPress={() => router.back()} className="p-1">
                        <Feather name="chevron-left" size={28} color="white" />
                    </TouchableOpacity>
                    <View className="flex-row items-center">
                        <Image source={{ uri: 'https://i.pravatar.cc/150?u=maciej' }} className="w-10 h-10 rounded-full" />
                        <Image source={{ uri: 'https://i.pravatar.cc/150?u=martina' }} className="w-10 h-10 rounded-full -ml-3 border-2 border-background" />
                    </View>
                    <TouchableOpacity onPress={() => router.push(`/chatroom/${id}/settings`)} className="ml-3 flex-1">
                        <Text className="text-text-main font-bold text-base">Martina Wolna</Text>
                        <Text className="text-text-secondary text-sm">Maciej Kowalski</Text>
                    </TouchableOpacity>
                </View>

                {/* Message List */}
                <FlatList
                    data={messages}
                    renderItem={({ item }) => <MessageBubble item={item} />}
                    keyExtractor={(item) => item.id}
                    className="px-4 flex-1"
                    inverted
                />

                {/* Message Input */}
                <View className="flex-row items-center bg-primary rounded-full p-2 mx-3 mb-2 space-x-2">
                    {/* Luôn có nút Camera */}
                    <TouchableOpacity className="w-9 h-9 bg-accent-green rounded-full justify-center items-center">
                        <Feather name="camera" size={22} color="white" />
                    </TouchableOpacity>

                    {/* Phần giữa linh hoạt: TextInput hoặc Voice Recorder */}
                    <View className="flex-1 h-11 bg-secondary rounded-xl justify-center">
                        {mode === 'text' ? (
                            <TextInput
                                placeholder="Write"
                                placeholderTextColor="#8A8A8E"
                                className="flex-1 text-white text-base h-9"
                                value={message}
                                onChangeText={setMessage}
                            />
                        ) : (
                            // Voice Recorder UI
                            <View className="flex-row items-center justify-between px-3">
                                <TouchableOpacity onPress={handleCancelRecording}>
                                    <Feather name="x" size={22} color="white" />
                                </TouchableOpacity>
                                <View className="flex-1 h-1 bg-white/20 mx-3 rounded-full">
                                    <Animated.View style={animatedRecordingStyle} className="h-full bg-accent-red rounded-full" />
                                </View>
                                <Text className="text-white">0:07</Text>
                            </View>
                        )}
                    </View>

                    {/* Nút cuối cùng linh hoạt: Mic, Send, hoặc Stop */}
                    {message.length > 0 ? (
                        // Nút SEND
                        <TouchableOpacity onPress={handleSendMessage} className="w-11 h-11 bg-accent-purple rounded-xl justify-center items-center">
                            <Feather name="arrow-up" size={22} color="white" />
                        </TouchableOpacity>
                    ) : mode === 'text' ? (
                        // Nút MIC
                        <TouchableOpacity onPress={handleStartRecording} className="w-11 h-11 bg-secondary rounded-xl justify-center items-center">
                            <Feather name="mic" size={22} color="white" />
                        </TouchableOpacity>
                    ) : (
                        // Nút STOP (hoặc gửi voice)
                        <TouchableOpacity onPress={handleStopRecording} className="w-11 h-11 bg-accent-red rounded-xl justify-center items-center">
                            <Feather name="stop-circle" size={22} color="white" />
                        </TouchableOpacity>
                    )}
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}