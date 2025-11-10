import { AppDispatch } from '@/store';
import { createChatRoom } from '@/store/room/actions';
import { User } from '@/store/user';
import { fetchAllUsers } from '@/store/user/actions';
import { selectAllUsers, selectUserProfile, selectUserStatus } from '@/store/user/selectors';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';


const UserItem = ({ item, onCreateChat }: { item: User, onCreateChat: (userId: number) => void }) => (
    <TouchableOpacity onPress={() => onCreateChat(item.id)} className="flex-row items-center justify-between p-4">
        <View>
            <Text className="text-white font-bold text-base">{item.username}</Text>
            <Text className="text-text-secondary mt-1">{item.email}</Text>
        </View>
        <Ionicons name="chatbubble-outline" size={24} color="#3478F6" />
    </TouchableOpacity>
);

// --- MAIN SCREEN ---
export default function UsersListScreen() {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();

    // Lấy dữ liệu từ Redux
    const allUsers = useSelector(selectAllUsers);
    const currentUser = useSelector(selectUserProfile); // Lấy profile của người dùng hiện tại
    const status = useSelector(selectUserStatus);

    // Fetch danh sách user khi vào màn hình
    useEffect(() => {
        dispatch(fetchAllUsers());
    }, [dispatch]);

    // BƯỚC 1: LỌC BỎ NGƯỜI DÙNG HIỆN TẠI RA KHỎI DANH SÁCH
    // useMemo để tối ưu, chỉ tính toán lại khi allUsers hoặc currentUser thay đổi
    const filteredUsers = useMemo(() => {
        if (!currentUser) {
            return allUsers; // Nếu chưa có profile, tạm thời hiển thị tất cả
        }
        return allUsers.filter(user => user.id !== currentUser.id);
    }, [allUsers, currentUser]);

    // Hàm xử lý tạo phòng chat
    const handleCreateChat = (userId: number) => {
        dispatch(createChatRoom({ memberIds: [userId] }))
            .unwrap()
            .then((createdRoom) => {
                // Sau khi tạo thành công, điều hướng đến phòng chat mới
                router.push(`/chatroom/${createdRoom.id}`);
            })
            .catch((error) => {
                console.error("Failed to create chat room:", error);
                // Có thể hiển thị Alert lỗi ở đây
            });
    };

    // Hiển thị loading
    if (status === 'loading' && filteredUsers.length === 0) {
        return (
            <SafeAreaView className="flex-1 bg-background justify-center items-center">
                <ActivityIndicator size="large" color="#fff" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background">
            {/* Cấu hình header cho màn hình */}
            <Stack.Screen
                options={{
                    title: 'New Chat',
                    headerStyle: { backgroundColor: '#1F2125' },
                    headerTintColor: 'white',
                }}
            />
            <FlatList
                data={filteredUsers}
                renderItem={({ item }) => <UserItem item={item} onCreateChat={handleCreateChat} />}
                keyExtractor={(item) => item.id.toString()}
                ItemSeparatorComponent={() => <View className="h-px bg-primary mx-4" />}
            />
        </SafeAreaView>
    );
}