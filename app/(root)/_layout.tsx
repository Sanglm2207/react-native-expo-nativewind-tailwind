import { Stack } from 'expo-router';

export default function RootAppLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />

      <Stack.Screen
        name="chatroom/[id]"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="chatroom/[id]/settings"
        options={{
          headerShown: false, // Ẩn header
          presentation: 'modal',
        }}
      />
    </Stack>
  );
}