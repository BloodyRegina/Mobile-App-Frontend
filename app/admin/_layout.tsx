import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AdminLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: '#ffebee' } }}>
      <Tabs.Screen name="dashboard" options={{ title: 'Dashboard', tabBarIcon: ({color}) => <Ionicons name="settings" size={24} color={color} /> }} />
      <Tabs.Screen name="members" options={{ title: 'Members', tabBarIcon: ({color}) => <Ionicons name="people" size={24} color={color} /> }} />
      <Tabs.Screen name="add-book" options={{ title: 'Add Book', tabBarIcon: ({color}) => <Ionicons name="add-circle" size={24} color={color} /> }} />
      <Tabs.Screen name="borrowed-list" options={{ title: 'Borrowed', tabBarIcon: ({color}) => <Ionicons name="list" size={24} color={color} /> }} />
    </Tabs>
  );
}