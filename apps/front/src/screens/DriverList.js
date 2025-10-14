import React, { useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList } from 'react-native';
import { useDispatch, useSelector } from "react-redux";
import { LinearGradient } from 'expo-linear-gradient';
import { getUsersRequest } from '../redux/slices/userSlice';

const DriverList = ({ navigation }) => {
    const dispatch = useDispatch();

    const { dataGetUsersRequest } = useSelector((state) => state.users);

    useEffect(() => {
        dispatch(getUsersRequest({
         page: 1,
         offset: 20,
         search: "",
       }));
    }, [])

  return (
    <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']}  style={styles.container}>
      <View style={{ width: '100%' }}>
        <View style={[ styles.row, styles.header ]}>
            <Text style={[styles.cell, styles.title]}>NAME</Text>
            <Text style={[styles.cell, styles.title]}>EMAIL</Text>
            <Text style={[styles.cell, styles.title]}>ADDRESS</Text>
        </View>
        <FlatList
          data={dataGetUsersRequest?.items?.filter(item => item.role.name === 'Driver')}
          keyExtractor={(item) => item.idUser.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
                <Text style={styles.cell}>{item.first_name} {item.last_name}</Text>
                <Text style={styles.cell}>{item.email_address}</Text>
                <Text style={styles.cell}>{item.phone_number}</Text>
            </View>
          )}
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-start', alignItems: 'stretch', width: '100%' },
    row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#ddd', width: '100%' },
    header: { backgroundColor: 'transparent' },
    cell: { flex: 1, padding: 10, textAlign: 'center' },
    title: { fontWeight: 600, color: '#000' }
});

export default DriverList;
