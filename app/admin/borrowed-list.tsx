import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getBorrowedBooks } from '../../data/mock';
import { useIsFocused } from '@react-navigation/native';
import { useState, useEffect } from 'react';

export default function BorrowedListScreen() {
  const [list, setList] = useState<any[]>([]);
  const isFocused = useIsFocused();
  useEffect(() => { if(isFocused) setList(getBorrowedBooks()); }, [isFocused]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Currently Borrowed Books</Text>
      <FlatList
        data={list}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={{fontWeight:'bold', color:'red'}}>{item.bookTitle}</Text>
            <Text>Borrowed by: {item.memberName}</Text>
            <Text>Date: {item.borrowDate}</Text>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({ container: {flex:1, padding:10}, header: {fontSize:20, marginTop:30, marginBottom:10}, card: {padding:15, backgroundColor:'white', marginBottom:10, borderLeftWidth:5, borderLeftColor:'red'} });