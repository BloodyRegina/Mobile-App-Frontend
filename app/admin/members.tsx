import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getAllMembers } from '../../data/mock';

export default function MemberListScreen() {
  return (
    <View style={styles.container}>
        <Text style={styles.header}>All Members</Text>
      <FlatList
        data={getAllMembers()}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={{fontWeight:'bold'}}>{item.fullName}</Text>
            <Text>User: {item.username} | Role: {item.role}</Text>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({ container: {flex:1, padding:10}, header: {fontSize:20, marginTop:30, marginBottom:10}, card: {padding:15, backgroundColor:'white', marginBottom:10} });