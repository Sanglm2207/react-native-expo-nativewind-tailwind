import { connectWebSocket } from '@/services/WebSocketService';
import { AppDispatch } from '@/store';
import { loginUser } from '@/store/auth/actions';
import { selectAuthError, selectAuthStatus, selectIsAuthenticated } from '@/store/auth/selectors';
import { getMyChatRooms } from '@/store/room';
import { getMyProfile } from '@/store/user/actions';
import { Link, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

export default function LoginScreen() {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();

    const [username, setUsername] = useState('admin1');
    const [password, setPassword] = useState('123456aA@');

    const authStatus = useSelector(selectAuthStatus);
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const authError = useSelector(selectAuthError);

    const isLoading = authStatus === 'loading';

    const handleLogin = () => {
        if (!username || !password) {
            Alert.alert("Lỗi", "Vui lòng nhập username và mật khẩu.");
            return;
        }
        dispatch(loginUser({ username, password }));
    };

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(getMyProfile()).then(() => {
                dispatch(getMyChatRooms()).then(() => {
                    connectWebSocket();
                });
            });
            router.replace('/(root)');
        }
        if (authStatus === 'failed' && authError) {
            Alert.alert('Đăng nhập thất bại', authError);
        }
    }, [isAuthenticated, authStatus, authError, dispatch, router]);

    return (
        <SafeAreaView className="flex-1 bg-background justify-center p-8">
            <Text className="text-white text-4xl font-bold mb-8 text-center">Welcome Back</Text>

            {/* SỬA LẠI Ô INPUT TỪ EMAIL SANG USERNAME */}
            <TextInput
                placeholder="Username"
                placeholderTextColor="gray"
                autoCapitalize="none"
                className="bg-primary text-white p-4 rounded-lg mb-4 text-base"
                value={username}
                onChangeText={setUsername}
            />

            <TextInput
                placeholder="Password"
                placeholderTextColor="gray"
                secureTextEntry
                className="bg-primary text-white p-4 rounded-lg mb-6 text-base"
                value={password}
                onChangeText={setPassword}
            />
            <TouchableOpacity
                onPress={handleLogin}
                className={`p-4 rounded-lg items-center ${isLoading ? 'bg-gray-500' : 'bg-accent-blue'}`}
                disabled={isLoading}
            >
                <Text className="text-white font-bold text-lg">
                    {isLoading ? 'Logging in...' : 'Login'}
                </Text>
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
                <Text className="text-text-secondary">Don't have an account? </Text>
                <Link href="/signup" asChild>
                    <TouchableOpacity disabled={isLoading}>
                        <Text className="text-accent-blue font-bold">Sign Up</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </SafeAreaView>
    );
}