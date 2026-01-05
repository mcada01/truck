import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList, TouchableOpacity, Modal } from 'react-native';
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../hooks/useAuth";
import { LinearGradient } from 'expo-linear-gradient';
import { getBookingsRequest } from "../redux/slices/bookingSlice";
import { hasRole } from "../utils/functions"

const HistoryList = ({ navigation }) => {
    const { user } = useAuth();
    const dispatch = useDispatch();

    const { dataGetBookingsRequest } = useSelector((state) => state.bookings);

    useEffect(() => {
        dispatch(getBookingsRequest({
         page: 1,
         offset: 20,
         search: "",
        }));
    }, [])

    useEffect(() => {
      console.log('FULL RESPONSE:', dataGetBookingsRequest);
    }, [dataGetBookingsRequest]);

    return (
      <>
        <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']}  style={styles.container}>
          <View style={{ width: '100%' }}>
            <View style={[ styles.row, styles.header ]}>
                <Text style={[styles.cell, styles.title]}>NAME</Text>
                <Text style={[styles.cell, styles.title]}>LOCATION</Text>
                <Text style={[styles.cell, styles.title]}>STATUS</Text>
            </View>
            <FlatList
                  data={hasRole(user, 'Driver') ? dataGetBookingsRequest?.items.filter(booking => booking.idUser === user.idUser) : dataGetBookingsRequest?.items}
                  keyExtractor={(item) => item.idBooking.toString()}
                  renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text style={styles.cell} numberOfLines={2} ellipsizeMode="tail">{item.parking.name}</Text>
                        <Text style={styles.cell} numberOfLines={2} ellipsizeMode="tail">{item.parking.location}</Text>
                        <Text style={styles.cell}>{item.status}</Text>
                    </View>
                  )}
            />
          </View>
        </LinearGradient>
       </>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-start', alignItems: 'stretch', width: '100%' },
    row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#ddd', width: '100%' },
    header: { backgroundColor: 'transparent' },
    cell: { flex: 1, padding: 10, textAlign: 'center' },
    title: { fontWeight: 600, color: '#000' },
});

export default HistoryList;
