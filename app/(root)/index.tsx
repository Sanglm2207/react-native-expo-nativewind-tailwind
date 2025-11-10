import FavouriteStories, { FavouriteStory } from '@/components/FavouriteStories';
import { disconnectWebSocket } from '@/services/WebSocketService';
import { AppDispatch } from '@/store';
import { logout } from '@/store/auth/reducers';
import { ChatRoomInfo, getMyChatRooms, selectAllChatRooms, selectRoomStatus } from '@/store/room';
import { selectUserProfile } from '@/store/user/selectors';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

type FavouriteChatListItem = { id: string; name: string; lastMessage: string; time: string; avatar: string; unread: number; isFavourite: boolean; };
const favouriteStories: FavouriteStory[] = [
  { id: '1', name: 'Bożenka Malina', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400' }, { id: '2', name: 'Anastazja Ziemkowska', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400' }, { id: '3', name: 'Magdalena Pomorska', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400' }, { id: '4', name: 'MC Bastek', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400' }, { id: '5', name: 'User 5', avatar: 'https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5?q=80&w=400' },
];
const favouriteChats: FavouriteChatListItem[] = [
  { id: '1', name: 'Bożenka Malina', lastMessage: 'Uploaded file.', time: 'Sun', unread: 5, avatar: 'https://picsum.photos/150?random=11', isFavourite: true }, { id: '2', name: 'Odeusz Piotrowski', lastMessage: 'Will do, super, thank you 😍', time: 'Tue', unread: 0, avatar: 'https://picsum.photos/150?random=12', isFavourite: true }, { id: '3', name: 'Anastazja Ziemkowska', lastMessage: 'See you tomorrow!', time: '10:45', unread: 2, avatar: 'https://picsum.photos/150?random=13', isFavourite: true },
];

const ChatItem = ({ item }: { item: ChatRoomInfo }) => {
  const formatTimestamp = (timestamp: string | undefined) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Link href={`/chatroom/${item.id}`} asChild>
      <TouchableOpacity className="flex-row items-center p-4">
        <View className="w-14 h-14 relative">
          <Image
            source={{ uri: item.roomAvatarUrl }}
            style={{ width: '100%', height: '100%', borderRadius: 9999 }}
            contentFit="cover"
          />
          {item.unreadCount > 0 && (
            <View className="absolute inset-0 bg-black/60 rounded-full justify-center items-center z-10">
              <Text className="text-white font-bold text-sm">+{item.unreadCount}</Text>
            </View>
          )}
        </View>

        {/* Phần Tên và Tin nhắn cuối cùng */}
        <View className="flex-1 ml-4">
          <Text className="text-text-main font-semibold text-base">{item.name}</Text>

          {item.lastMessage ? (
            <Text className="text-text-secondary mt-1" numberOfLines={1}>
              {item.lastMessage.content}
            </Text>
          ) : (
            <Text className="text-text-secondary/70 mt-1 italic" numberOfLines={1}>
              Chưa có tin nhắn
            </Text>
          )}
        </View>

        <View className="items-end space-y-2 ml-2">
          {/* Chỉ hiển thị Text thời gian khi có lastMessage */}
          {item.lastMessage && (
            <Text className="text-text-secondary text-xs">
              {formatTimestamp(item.lastMessage.timestamp)}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    </Link>
  );
};


// --- MAIN SCREEN ---
export default function ChatListScreen() {
  const userProfile = useSelector(selectUserProfile);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  // Lấy dữ liệu từ Redux room slice
  const chatRooms = useSelector(selectAllChatRooms);
  const roomStatus = useSelector(selectRoomStatus);

  // Tự động gọi API khi component được mount
  useEffect(() => {
    if (roomStatus === 'idle') {
      dispatch(getMyChatRooms());
    }
  }, [roomStatus, dispatch]);

  const handleLogout = () => {
    disconnectWebSocket();
    dispatch(logout());
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-row justify-between items-center px-4 pt-2 pb-4">
        <Text className="text-text-main text-3xl font-bold">
          {userProfile ? `Xin chào, ${userProfile.username}!` : 'Welcome'}
        </Text>
        <View className="flex-row items-center space-x-5 mr-3">
          <TouchableOpacity
            className="bg-accent-blue w-9 h-9 rounded-full justify-center items-center"
            onPress={() => router.push('/users')}
          >
            <Feather name="plus" size={22} color="white" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogout}>
            <Feather name="log-out" size={24} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>

      <View className="px-4 pb-4 flex-row items-center">
        <View className="bg-primary flex-row items-center p-3 rounded-lg flex-1">
          <TextInput
            placeholder="Search..."
            placeholderTextColor="#8A8A8E"
            className="text-text-main flex-1 text-base mr-3"
          />
        </View>
        <TouchableOpacity className="bg-primary w-[46px] h-[46px] rounded-lg justify-center items-center ml-2">
          <Feather name="search" size={20} color="#8A8A8E" />
        </TouchableOpacity>
      </View>
      <View className="px-4 mb-2">
        <Text className="text-text-main text-xl font-bold">Favourites</Text>
      </View>
      <FavouriteStories stories={favouriteStories} />

      {roomStatus === 'loading' && <ActivityIndicator size="large" color="#fff" className="mt-8" />}
      {roomStatus === 'succeeded' && (
        <FlatList
          data={chatRooms}
          renderItem={({ item }) => <ChatItem item={item} />}
          keyExtractor={(item) => item.id.toString()}
        />
      )}
    </SafeAreaView>
  );
}