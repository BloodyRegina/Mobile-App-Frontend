import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function UserHome() {
  const { name } = useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome, {name}!</Text>
      <Text style={styles.info}>Select "Books" tab to borrow.</Text>
      <Text style={styles.info}>Select "Return" tab to return books.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
    welcome: { fontSize: 24, fontWeight: 'bold', color: '#333' },
    info: { fontSize: 16, marginTop: 10, color: '#666' }
});