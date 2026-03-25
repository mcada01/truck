import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList, TouchableOpacity, Modal } from 'react-native';
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../hooks/useAuth";
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import { getParkingsRequest, deleteParkingRequest, deleteParkingReset } from "../redux/slices/parkingSlice";
import { addAlert } from "../redux/slices/alertSlice"
import { hasPermission, hasRole } from "../utils/functions"

const ParkingList = ({ navigation, setActiveTab, setEditingParking }) => {
    const { user } = useAuth();
    const dispatch = useDispatch();
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [parkingToDelete, setParkingToDelete] = useState(null);

    const { dataGetParkingsRequest, dataDeleteParkingRequest, dataErrorDeleteParkingRequest, errorDeleteParkingRequest } = useSelector((state) => state.parkings);

    useEffect(() => {
        dispatch(getParkingsRequest({
         page: 1,
         offset: 20,
         search: "",
        }));
    }, [])

    useEffect(() => {
        if (errorDeleteParkingRequest) {
          dispatch(
            addAlert({
              id: Date.now(),
              type: "danger",
              title: "❌ Error",
              message: dataErrorDeleteParkingRequest,
              timeout: 5000,
            })
          );
          dispatch(deleteParkingReset());
        }
    }, [errorDeleteParkingRequest]);

    useEffect(() => {
        if (dataDeleteParkingRequest) {
          dispatch(
            addAlert({
              id: Date.now(),
              type: "success",
              title: "✅ Success",
              message: "Parking deleted",
              timeout: 5000,
            })
          );
          dispatch(getParkingsRequest({
           page: 1,
           offset: 20,
           search: "",
          }));
          dispatch(deleteParkingReset());
        }
    }, [dataDeleteParkingRequest]);

  return (
  <>
    {showConfirmModal && (
      <Modal
        transparent={true}
        animationType="fade"
        visible={showConfirmModal}
        onRequestClose={() => setShowConfirmModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            <Text style={styles.modalTitle}>Confirm Delete</Text>
            <Text style={styles.modalText}>
              Are you sure you want to delete: {parkingToDelete?.name} - {parkingToDelete?.location}?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                onPress={() => setShowConfirmModal(false)}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "red" }]}
                onPress={() => {
                  dispatch(deleteParkingRequest(parkingToDelete?.idParking));
                  setShowConfirmModal(false);
                }}
              >
                <Text style={{ color: "#fff" }}>Delete</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>
    )}

    <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']}  style={styles.container}>
      <View style={{ width: '100%' }}>
        <View style={[ styles.row, styles.header ]}>
            <Text style={[styles.cell, styles.title]}>NAME</Text>
            <Text style={[styles.cell, styles.title]}>LOCATION</Text>
            <Text style={[styles.cell, styles.title]}>AVAILABILITY</Text>
            <Text style={[styles.cell, styles.title]}>ACTIONS</Text>
        </View>
        <FlatList
          data={hasRole(user, 'Admin parking') ? dataGetParkingsRequest?.items?.filter(parking => parking.idUser === user.idUser) : []}
          keyExtractor={(item) => item.idParking.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
                <Text style={styles.cell} numberOfLines={2} ellipsizeMode="tail">{item.name}</Text>
                <Text style={styles.cell} numberOfLines={2} ellipsizeMode="tail">{item.location}</Text>
                <Text style={styles.cell}>{item.availability}</Text>
                <View style={[styles.cell, { flexDirection: 'row', justifyContent: 'center' }]}>
                    {hasPermission(user, 'update-parking') &&
                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={() => { setEditingParking(item); setActiveTab("create"); navigation.setParams({ editingParkingParam: item, selectedLocation: undefined }); }}
                        >
                            <FontAwesomeIcon icon={faPenToSquare} size={22} />
                        </TouchableOpacity>}
                    {hasPermission(user, 'delete-parking') &&
                        <TouchableOpacity
                          style={styles.iconButton}
                          onPress={() => {
                              setParkingToDelete(item);
                              setShowConfirmModal(true);
                          }}
                        >
                          <FontAwesomeIcon icon={faTrash} size={22} />
                        </TouchableOpacity>}
                </View>
            </View>
          )}
        />
      </View>
    </LinearGradient>
   </>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-start', alignItems: 'stretch', width: '100%' },
    row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#ddd', width: '100%' },
    header: { backgroundColor: 'transparent' },
    cell: { flex: 1, padding: 10, textAlign: 'center' },
    title: { fontWeight: 600, color: '#000' },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      width: "80%",
      backgroundColor: "#fff",
      borderRadius: 10,
      padding: 20,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 10,
    },
    modalText: {
      fontSize: 16,
      marginBottom: 20,
    },
    modalButtons: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    modalButton: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 8,
    },
});

export default ParkingList;
