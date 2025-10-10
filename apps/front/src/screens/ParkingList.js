import React, { useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList } from 'react-native';
import { useDispatch, useSelector } from "react-redux";
import { LinearGradient } from 'expo-linear-gradient';
import { getParkingsRequest } from "../redux/slices/parkingSlice.ts";

const ParkingList = ({ navigation }) => {
    const dispatch = useDispatch();

    const { dataGetParkingsRequest } = useSelector((state) => state.parkings);

    useEffect(() => {
            dispatch(getParkingsRequest({
             page: 1,
             offset: 20,
             search: "",
           }));
        }, [])

  return (
    <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']}  style={styles.container}>
      <View>
        <View style={[ styles.row, styles.header ]}>
            <Text style={[styles.cell, styles.title]}>NAME</Text>
            <Text style={[styles.cell, styles.title]}>LOCATION</Text>
            <Text style={[styles.cell, styles.title]}>AVAILABILITY</Text>
        </View>
        <FlatList
          data={dataGetParkingsRequest?.items}
          keyExtractor={(item) => item.idParking.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
                <Text style={styles.cell}>{item.name}</Text>
                <Text style={styles.cell}>{item.location}</Text>
                <Text style={styles.cell}>{item.availability}</Text>
            </View>
          )}
        />
      </View>
      <Button title="New parking" onPress={() => navigation.navigate('CreateParking')} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
    row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#ddd' },
    header: { backgroundColor: 'transparent' },
    cell: { flex: 1, padding: 10, textAlign: 'center' },
    title: { fontWeight: 600, color: '#000' }
});

export default ParkingList;
