import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- MOCK DATA ---
const teamMembers = [
    { id: '1', name: 'Maciej Kowalski', role: 'full access', avatar: 'https://i.pravatar.cc/150?u=maciej' },
    { id: '2', name: 'Odeusz Piotrowski', role: 'regular access', avatar: 'https://i.pravatar.cc/150?u=odeusz' },
    { id: '3', name: 'Bożenka Malina', role: 'full access', avatar: 'https://i.pravatar.cc/150?u=bozenka' },
    { id: '4', name: 'Anastazja Ziemkowska', role: 'regular access', avatar: 'https://i.pravatar.cc/150?u=anastazja' },
];

// --- COMPONENTS ---
const MemberItem = ({ member }: { member: (typeof teamMembers)[0] }) => {
    const [role, setRole] = useState(member.role);

    return (
        <View className="flex-row items-center justify-between p-3">
            <View className="flex-row items-center">
                <Image source={{ uri: member.avatar }} className="w-12 h-12 rounded-full mr-4" />
                <Text className="text-text-main font-semibold">{member.name}</Text>
            </View>
            <View className="flex-row items-center bg-primary rounded-lg p-1">
                <TouchableOpacity onPress={() => setRole('full access')}
                    className={`px-3 py-1 rounded ${role === 'full access' ? 'bg-accent-purple' : ''}`}
                >
                    {/* Bọc chuỗi text trong thẻ <Text> */}
                    <Text className="text-text-main text-xs">full access</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setRole('regular access')}
                    className={`px-3 py-1 rounded ${role === 'regular access' ? 'bg-secondary' : ''}`}
                >
                    {/* Bọc chuỗi text trong thẻ <Text> */}
                    <Text className="text-text-main text-xs">regular access</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity>
                <Feather name="trash-2" size={20} color="#8A8A8E" />
            </TouchableOpacity>
        </View>
    );
};

// --- MAIN SCREEN ---
export default function ChatRoomSettings() {
    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="p-4">
                <Text className="text-text-main text-2xl font-bold text-center mb-6">Chatroom</Text>

                {/* Action Buttons */}
                <View className="flex-row space-x-4 mb-8">
                    <TouchableOpacity className="flex-1 bg-accent-blue p-3 rounded-lg items-center">
                        <Text className="text-white font-bold">New user</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 bg-accent-red p-3 rounded-lg items-center">
                        <Text className="text-white font-bold">Delete chatroom</Text>
                    </TouchableOpacity>
                </View>

                {/* Team List */}
                <Text className="text-text-main text-xl font-bold mb-2">Team</Text>
                <FlatList
                    data={teamMembers}
                    renderItem={({ item }) => <MemberItem member={item} />}
                    keyExtractor={(item) => item.id}
                />
            </View>
        </SafeAreaView>
    );
}