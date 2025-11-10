import { connectWebSocket, disconnectWebSocket } from '@/services/WebSocketService';
import { AppDispatch } from '@/store';
import { selectAuthIsLoading, selectIsAuthenticated } from '@/store/auth/selectors';
import { getMyChatRooms } from '@/store/room';
import { getMyProfile } from '@/store/user/actions';
import { useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export function useSession() {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const isLoading = useSelector(selectAuthIsLoading);
    const segments = useSegments();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        if (isLoading) {
            return;
        }

        const inAuthGroup = segments[0] === '(auth)';

        // Nếu chưa đăng nhập  -> đẩy về login
        if (!isAuthenticated && !inAuthGroup) {
            disconnectWebSocket();
            router.replace('/(auth)/login');
        }
        // Nếu đã đăng nhập  -> đẩy vào app
        else if (isAuthenticated && inAuthGroup) {
            router.replace('/(root)');
        }
        // Nếu đã đăng nhập, hãy chắc chắn là đã có thông tin profile
        else if (isAuthenticated) {
            dispatch(getMyProfile());
            dispatch(getMyChatRooms()).then(() => {
                connectWebSocket(); // Chỉ kết nối SAU KHI đã lấy được danh sách phòng
            }); (getMyProfile());
        }

    }, [isAuthenticated, isLoading, segments, router, dispatch]);
}