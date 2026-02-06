import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#4A90E2' }, headerTintColor: '#fff' }}>
      <Stack.Screen name="index" options={{ title: 'Login' }} />
      <Stack.Screen name="admin-login" options={{ title: 'Admin Login' }} />
      <Stack.Screen name="register" options={{ title: 'Register Member' }} />
      <Stack.Screen name="user" options={{ headerShown: false }} />
      <Stack.Screen name="admin" options={{ headerShown: false }} />
    </Stack>
  );
}