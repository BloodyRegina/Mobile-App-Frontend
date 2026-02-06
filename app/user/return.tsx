import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getMyActiveBorrows, returnBook } from '../../data/mock';
import { useIsFocused } from '@react-navigation/native';

export default function ReturnScreen() {
  const { userId } = useLocalSearchParams();
  const [myBooks, setMyBooks] = useState<any[]>([]);
  const isFocused = useIsFocused();

  const loadData = () => setMyBooks(getMyActiveBorrows(userId as string));
  useEffect(() => { if(isFocused) loadData(); }, [isFocused]);

  const handleReturn = (recordId: string, bookId: string) => {
    if (returnBook(recordId, bookId)) {
      Alert.alert('Returned', 'Book returned successfully');
      loadData();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Books to Return</Text>
      <FlatList
        data={myBooks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.bookTitle}>{item.bookTitle}</Text>
            <Text>Borrowed on: {item.borrowDate}</Text>
            <Button title="Return" color="orange" onPress={() => handleReturn(item.id, item.bookId)} />
          </View>
        )}
      />
    </View>
  );
}
// ใช้ styles เดียวกับ Book List ได้เลย
const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, marginTop: 30 },
    card: { backgroundColor: 'white', padding: 15, marginBottom: 10, borderRadius: 8, elevation: 2 },
    bookTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 }
});