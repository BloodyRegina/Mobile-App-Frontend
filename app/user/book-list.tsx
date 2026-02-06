import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getAvailableBooks, borrowBook } from '../../data/mock';
import { useIsFocused } from '@react-navigation/native'; // เพื่อ refresh ข้อมูล

export default function BookListScreen() {
  const { userId } = useLocalSearchParams();
  const [books, setBooks] = useState(getAvailableBooks());
  const isFocused = useIsFocused();

  useEffect(() => { if(isFocused) setBooks([...getAvailableBooks()]); }, [isFocused]);

  const handleBorrow = (bookId: string) => {
    if (borrowBook(userId as string, bookId)) {
      Alert.alert('Success', 'Book Borrowed!');
      setBooks([...getAvailableBooks()]);
    } else {
      Alert.alert('Failed', 'Book not available');
    }
  };

  return (
    <View style={styles.container}>
        <Text style={styles.header}>All Books</Text>
      <FlatList
        data={books}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
                <Text style={styles.bookTitle}>{item.title}</Text>
                <Text>By: {item.author}</Text>
                <Text style={{color: item.status === 'available' ? 'green' : 'red'}}>Status: {item.status}</Text>
            </View>
            {item.status === 'available' && (
              <Button title="Borrow" onPress={() => handleBorrow(item.id)} />
            )}
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, marginTop: 30 },
    card: { backgroundColor: 'white', padding: 15, marginBottom: 10, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 },
    bookTitle: { fontWeight: 'bold', fontSize: 16 }
});