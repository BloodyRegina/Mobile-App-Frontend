import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { login } from '../data/mock';

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const user = login(username, password);
    if (user && user.role === 'user') {
      router.replace({ pathname: '/user/home', params: { userId: user.id, name: user.fullName } });
    } else {
      Alert.alert('Error', 'Invalid User credentials');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Library User Login</Text>
      <TextInput placeholder="Username" style={styles.input} value={username} onChangeText={setUsername} />
      <TextInput placeholder="Password" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
      <Button title="Login" onPress={handleLogin} />
      
      <TouchableOpacity onPress={() => router.push('/register')} style={{ marginTop: 20 }}>
        <Text style={styles.link}>No account? Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/admin-login')} style={{ marginTop: 20 }}>
        <Text style={styles.adminLink}>Go to Admin Login</Text>
      </TouchableOpacity>
    </View>
  );
}
// (Styles - ใส่ไว้ท้ายไฟล์)
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  link: { color: 'blue', textAlign: 'center' },
  adminLink: { color: 'red', textAlign: 'center', fontWeight: 'bold' }
});