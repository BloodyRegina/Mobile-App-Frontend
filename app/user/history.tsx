import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getMyHistory } from '../../data/mock';
import { useIsFocused } from '@react-navigation/native';
import { useState, useEffect } from 'react';

export default function HistoryScreen() {
  const { userId } = useLocalSearchParams();
  const [history, setHistory] = useState<any[]>([]);
  const isFocused = useIsFocused();

  useEffect(() => { if(isFocused) setHistory(getMyHistory(userId as string)); }, [isFocused]);

  return (
    <View style={styles.container}>
        <Text style={styles.header}>My History</Text>
      <FlatList
        data={history}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.bookTitle}>{item.bookTitle}</Text>
            <Text>Borrowed: {item.borrowDate}</Text>
            <Text>Returned: {item.returnDate ? item.returnDate : 'Not returned yet'}</Text>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, marginTop: 30 },
    card: { backgroundColor: 'white', padding: 15, marginBottom: 10, borderRadius: 8, elevation: 2 },
    bookTitle: { fontWeight: 'bold', fontSize: 16 }
});