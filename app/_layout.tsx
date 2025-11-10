import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { Provider } from 'react-redux';
import "../global.css";
import { store } from '../store';

// Giữ màn hình chờ hiển thị
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // có thể thực hiện các tác vụ khởi tạo khác ở đây nếu cần
        // (ví dụ: tải dữ liệu từ AsyncStorage,...)

        // Tạo một khoảng trễ nhân tạo ngắn để đảm bảo các tiến trình nền hoàn tất.
        // Đây là chìa khóa để giải quyết race condition với NativeWind.
        await new Promise(resolve => setTimeout(resolve, 200)); // Đợi 200ms

      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    // Chỉ chạy hàm prepare khi font đã load xong
    if (loaded || error) {
      prepare();
    }
  }, [loaded, error]);

  // BƯỚC 3: Ẩn splash screen và render UI chỉ khi app đã sẵn sàng
  useEffect(() => {
    if (appIsReady) {
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(root)" />
          <Stack.Screen name="(auth)" />
        </Stack>
      </Provider>
    </GestureHandlerRootView>
  );
}