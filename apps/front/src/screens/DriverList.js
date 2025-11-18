import React, { useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useAuth } from "../hooks/useAuth";
import { useDispatch, useSelector } from "react-redux";
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faFile } from '@fortawesome/free-solid-svg-icons';
import { getUsersRequest } from '../redux/slices/userSlice';
import {hasPermission} from "../utils/functions"

const DriverList = ({ navigation, setReturnTab }) => {
    const { user } = useAuth();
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
            <Text style={[styles.cell, styles.title]}>VEHICLE</Text>
            {(hasPermission(user, 'create-vehicle') || hasPermission(user, 'update-vehicle')) && <Text style={[styles.cell, styles.title]}>ACTION</Text>}
        </View>
        <FlatList
          data={dataGetUsersRequest?.items?.filter(item => item.role.name === 'Driver')}
          keyExtractor={(item) => item.idUser.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
                <Text style={styles.cell}>{item.first_name} {item.last_name}</Text>
                <Text style={styles.cell}>{item.email_address}</Text>
                <Text style={styles.cell}>{item.vehicle?.brand || 'No assigned'}</Text>
                {(hasPermission(user, 'create-vehicle') || hasPermission(user, 'update-vehicle')) && <View style={[styles.cell, { flexDirection: 'row', justifyContent: 'center' }]}>
                    <TouchableOpacity
                      style={styles.iconButton}
                      onPress={() => {navigation.navigate("RegisterVehicle", { driver: item, fromProfile: true, }), setReturnTab(false);}}
                    >
                      <FontAwesomeIcon icon={faFile} size={22} />
                    </TouchableOpacity>
                </View>}
            </View>
          )}
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
    container: { marginTop: 40, flex: 1, justifyContent: 'flex-start', alignItems: 'stretch', width: '100%' },
    row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#ddd', width: '100%' },
    header: { backgroundColor: 'transparent' },
    cell: { flex: 1, padding: 10, textAlign: 'center' },
    title: { fontWeight: 600, color: '#000' },
    iconButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});

export default DriverList;
