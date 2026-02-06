import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // ต้องลง expo install @expo/vector-icons

export default function UserLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({color}) => <Ionicons name="home" size={24} color={color} /> }} />
      <Tabs.Screen name="book-list" options={{ title: 'Books', tabBarIcon: ({color}) => <Ionicons name="book" size={24} color={color} /> }} />
      <Tabs.Screen name="return" options={{ title: 'Return', tabBarIcon: ({color}) => <Ionicons name="arrow-undo" size={24} color={color} /> }} />
      <Tabs.Screen name="history" options={{ title: 'History', tabBarIcon: ({color}) => <Ionicons name="time" size={24} color={color} /> }} />
    </Tabs>
  );
}