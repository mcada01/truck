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

    return (
      <>
        <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']}  style={styles.container}>
          <View style={styles.tableContainer}>
            <View style={[styles.row, styles.header]}>
              <View style={styles.cell}>
                <Text style={styles.title}>NAME</Text>
              </View>
              <View style={styles.cell}>
                <Text style={styles.title}>LOCATION</Text>
              </View>
              <View style={styles.cell}>
                <Text style={styles.title}>STATUS</Text>
              </View>
            </View>

            <FlatList
              data={hasRole(user, 'Driver')
                ? dataGetBookingsRequest?.items.filter(booking => booking.idUser === user.idUser)
                : dataGetBookingsRequest?.items
              }
              keyExtractor={(item) => item.idBooking.toString()}
              renderItem={({ item }) => (
                <View style={styles.row}>
                  <TouchableOpacity
                    style={styles.cell}
                    activeOpacity={0.6}
                    onPress={() => navigation.navigate("HistoricDetail", { booking: item })}
                  >
                    <Text style={styles.linkText} numberOfLines={2} ellipsizeMode="tail">
                      {item.parking.name}
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.cell}>
                    <Text numberOfLines={2} ellipsizeMode="tail">
                      {item.parking.location}
                    </Text>
                  </View>

                  <View style={styles.cell}>
                    <Text>{item.status}</Text>
                  </View>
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
//    row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#ddd', width: '100%' },
//    header: { backgroundColor: 'transparent' },
//    cell: { flex: 1, padding: 10, textAlign: 'center' },
//    title: { fontWeight: 600, color: '#000' },
//    linkText: { textAlign: 'center', color: '#007AFF', textDecorationLine: 'underline', fontWeight: '500', fontSize: 15 },
    tableContainer: {
        width: '100%',
      },
      row: {
        flexDirection: 'row',
        width: '100%',
        borderBottomWidth: 1,
        borderColor: '#e0e0e0',
        alignItems: 'center',
      },
      header: {
        backgroundColor: '#f7f7f7',
      },
      cell: {
        flex: 1,
        padding: 12,
        justifyContent: 'center',
        alignItems: 'center',   // 👈 CLAVE
      },

      title: {
        fontWeight: '600',
        color: '#000',
        textAlign: 'center',
      },
      linkText: {
        color: '#007AFF',
        textDecorationLine: 'underline',
        fontWeight: '500',
        fontSize: 15,
        textAlign: 'center',
      },
});

export default HistoryList;
