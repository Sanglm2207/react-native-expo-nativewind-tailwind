import { useSession } from '@/hooks/useSession';
import { Stack } from 'expo-router';

export default function RootAppLayout() {
  useSession();
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="users" options={{ title: 'New Chat', headerStyle: { backgroundColor: '#1F2125' }, headerTintColor: 'white' }} />
      <Stack.Screen name="chatroom/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="chatroom/[id]/settings" options={{ headerShown: false, presentation: 'modal' }} />
    </Stack>
  );
}