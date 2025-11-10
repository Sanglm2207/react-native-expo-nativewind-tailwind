import FavouriteStories from '@/components/FavouriteStories';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image'; // Import thêm ImageBackground
import { Link } from 'expo-router';
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- TYPES ---
type FavouriteStory = {
  id: string;
  name: string;
  avatar: string;
};

type FavouriteChatListItem = {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  avatar: string;
  unread: number;
  isFavourite: boolean;
};

// --- MOCK DATA (Chuẩn theo Figma 001) ---
const favouriteStories: FavouriteStory[] = [
  { id: '1', name: 'Bożenka Malina', avatar: 'https://picsum.photos/95/140?random=1' },
  { id: '2', name: 'Anastazja Ziemkowska', avatar: 'https://picsum.photos/95/140?random=2' },
  { id: '3', name: 'Magdalena Pomorska', avatar: 'https://picsum.photos/95/140?random=3' },
  { id: '4', name: 'MC Bastek', avatar: 'https://picsum.photos/95/140?random=4' },
  { id: '5', name: 'User 5', avatar: 'https://picsum.photos/95/140?random=5' },
];


const favouriteChats: FavouriteChatListItem[] = [
  { id: '1', name: 'Bożenka Malina', lastMessage: 'Uploaded file.', time: 'Sun', unread: 5, avatar: 'https://picsum.photos/150?random=11', isFavourite: true },
  { id: '2', name: 'Odeusz Piotrowski', lastMessage: 'Will do, super, thank you 😍', time: 'Tue', unread: 0, avatar: 'https://picsum.photos/150?random=12', isFavourite: true },
  { id: '3', name: 'Anastazja Ziemkowska', lastMessage: 'See you tomorrow!', time: '10:45', unread: 2, avatar: 'https://picsum.photos/150?random=13', isFavourite: true },
  { id: '4', name: 'Magdalena Pomorska', lastMessage: 'Thanks a lot!', time: '09:30', unread: 0, avatar: 'https://picsum.photos/150?random=14', isFavourite: true },
  { id: '5', name: 'MC Bastek', lastMessage: 'Let me know when you are free.', time: 'Mon', unread: 1, avatar: 'https://picsum.photos/150?random=15', isFavourite: true },
];


const ChatItem = ({ item }: { item: FavouriteChatListItem }) => (
  <Link href={`/chatroom/${item.id}`} asChild>
    <TouchableOpacity className="flex-row items-center p-4">
      <View className="w-14 h-14 relative">
        <Image
          source={{ uri: item.avatar }}
          // Đảm bảo style này vẫn còn để ảnh có kích thước
          style={{ width: '100%', height: '100%', borderRadius: 9999 }}
          contentFit="cover"
        />
        {item.unread > 0 && (
          <View className="absolute inset-0 bg-black/60 rounded-full justify-center items-center z-10">
            <Text className="text-white font-bold text-sm">+{item.unread}</Text>
          </View>
        )}
      </View>

      <View className="flex-1 ml-4">
        <Text className="text-text-main font-semibold text-base">{item.name}</Text>
        <Text className="text-text-secondary mt-1" numberOfLines={1}>{item.lastMessage}</Text>
      </View>

      <View className="items-end space-y-2 ml-2">
        <Text className="text-text-secondary text-xs">{item.time}</Text>
      </View>
    </TouchableOpacity>
  </Link>
);


// --- MAIN SCREEN ---
export default function FavouritesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 pt-2 pb-4">
        <View className="flex-row items-center">
          <Image source={require('../../assets/images/icon.png')} className="w-10 h-10" />
          <Text className="text-text-main text-2xl font-bold ml-3">Martina Wolna</Text>
        </View>
        <TouchableOpacity className="bg-accent-blue w-9 h-9 rounded-full justify-center items-center">
          <Feather name="plus" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Search Input */}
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

      {/* Title */}
      <View className="px-4 mb-2">
        <Text className="text-text-main text-xl font-bold">Favourites</Text>
      </View>

      {/* Horizontal Story List */}
      <FavouriteStories stories={favouriteStories} />

      {/* Main Chat List */}
      <FlatList
        data={favouriteChats}
        renderItem={({ item }) => <ChatItem item={item} />}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
}