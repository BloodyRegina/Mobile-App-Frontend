import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { addBook } from '../../data/mock';

export default function AddBookScreen() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const handleAdd = () => {
    if (!title || !author) return Alert.alert('Error', 'Missing fields');
    addBook(title, author);
    Alert.alert('Success', 'Book Added');
    setTitle(''); setAuthor('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add New Book</Text>
      <TextInput placeholder="Book Title" style={styles.input} value={title} onChangeText={setTitle} />
      <TextInput placeholder="Author" style={styles.input} value={author} onChangeText={setAuthor} />
      <Button title="Save Book" onPress={handleAdd} />
    </View>
  );
}
const styles = StyleSheet.create({ container: {flex:1, padding:20, justifyContent:'center'}, header: {fontSize:24, marginBottom:20}, input: {borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:10, borderRadius:5, backgroundColor:'white'} });