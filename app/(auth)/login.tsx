import { Link, useRouter } from 'expo-router';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
    const router = useRouter();

    const handleLogin = () => {
        // Logic đăng nhập sẽ ở đây
        // Sau khi thành công, điều hướng vào app
        router.replace('/(tabs)');
    };

    return (
        <SafeAreaView className="flex-1 bg-[#1C1C1E] justify-center p-8">
            <Text className="text-white text-4xl font-bold mb-8 text-center">Welcome Back</Text>
            <TextInput
                placeholder="Email"
                placeholderTextColor="gray"
                keyboardType="email-address"
                className="bg-gray-800 text-white p-4 rounded-lg mb-4 text-base"
            />
            <TextInput
                placeholder="Password"
                placeholderTextColor="gray"
                secureTextEntry
                className="bg-gray-800 text-white p-4 rounded-lg mb-6 text-base"
            />
            <TouchableOpacity onPress={handleLogin} className="bg-blue-600 p-4 rounded-lg items-center">
                <Text className="text-white font-bold text-lg">Login</Text>
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
                <Text className="text-gray-400">Don't have an account? </Text>
                <Link href="/signup" asChild>
                    <TouchableOpacity>
                        <Text className="text-blue-500 font-bold">Sign Up</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </SafeAreaView>
    );
}