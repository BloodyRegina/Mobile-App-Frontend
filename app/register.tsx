import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { register } from '../data/mock';

export default function RegisterScreen() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '', fullName: '' });

  const handleRegister = () => {
    if (!form.username || !form.password) return Alert.alert('Error', 'Fill all fields');
    register({ id: Date.now().toString(), ...form, role: 'user' });
    Alert.alert('Success', 'Registered! Please login.');
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Username</Text>
      <TextInput style={styles.input} onChangeText={t => setForm({...form, username: t})} />
      <Text style={styles.label}>Password</Text>
      <TextInput style={styles.input} secureTextEntry onChangeText={t => setForm({...form, password: t})} />
      <Text style={styles.label}>Full Name</Text>
      <TextInput style={styles.input} onChangeText={t => setForm({...form, fullName: t})} />
      <Button title="Register" onPress={handleRegister} />
    </View>
  );
}
const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    label: { marginBottom: 5, fontWeight: 'bold' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 },
  });