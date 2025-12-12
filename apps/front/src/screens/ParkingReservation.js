import React, { useState, useEffect } from 'react'
import * as Location from "expo-location"
import { View, TextInput, StyleSheet, Pressable, Text, TouchableOpacity, FlatList, Image, ScrollView, Dimensions } from "react-native"
import Icon from 'react-native-vector-icons/FontAwesome'
import { RadioButton, TextInput as PaperTextInput, Button } from "react-native-paper"
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import * as ImagePicker from 'expo-image-picker';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useDispatch, useSelector } from "react-redux"
import { LinearGradient } from 'expo-linear-gradient'
import Svg, { Path } from 'react-native-svg'
import { faCircleXmark, faWifi, faRestroom, faBed, faPaw } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { createParkingRequest, createParkingReset, updateParkingRequest, updateParkingReset } from "../redux/slices/parkingSlice"
import { addAlert } from "../redux/slices/alertSlice"
import HeaderWave from '../components/HeaderWave'
import { getAmenitiesRequest } from "../redux/slices/amenitySlice"

const ParkingReservation = ({ navigation, route }) => {
    const parking = route.params?.parking;
    const API_URL = process.env.EXPO_PUBLIC_API_URL;
    const dispatch = useDispatch();
    const [errorMessage, setErrorMessage] = useState('');
    const [name, setName] = useState("");
    const [cost, setCost] = useState(null);
    const [amenitiesParkings, setAmenitiesParkings] = useState([]);
    const [comment, setComment] = useState('');
    const [parkingImages, setParkingImages] = useState([]);

    const [openFrom, setOpenFrom] = useState(false);
    const [openTo, setOpenTo] = useState(false);

    const [dateFrom, setDateFrom] = useState(null);
    const [dateTo, setDateTo] = useState(null);

    const [hours, setHours] = useState(0);
    const [total, setTotal] = useState(0);

    const screenWidth = Dimensions.get("window").width;
    const imageSize = (screenWidth / 2) - 20;

    const iconMap = {
          wifi: faWifi,
          restroom: faRestroom,
          bed: faBed,
          paw: faPaw,
    };

    const { dataGetAmenitiesRequest } = useSelector((state) => state.amenities);

    useEffect(() => {
        dispatch(getAmenitiesRequest({
         page: 1,
         offset: 20,
         search: "",
       }));
    }, [])

    useEffect(() => {
        if (parking) {
            const selectedAmenities = parking?.amenitiesParkings?.map(item => {return item.idAmenity});

            setName(parking?.name || '');
            setCost(parking?.cost || null);
            setAmenitiesParkings(selectedAmenities || []);
            setComment(parking?.comment || '');

            if (parking.images && parking.images.length > 0) {
                const loaded = parking.images.map(img => ({
                    uri: `${API_URL.replace('/api/v1', '')}/uploads/parkings/${img.fileName}`,
                    existing: true,
                    fileName: img.fileName,
                    idParkingImages: img.idParkingImages
                }));

                setParkingImages(loaded);
            } else {
                setParkingImages([]);
            }
        }
    }, [parking])

    const calculateValues = () => {
      if (!dateFrom || !dateTo) return;

      const diffMs = dateTo.getTime() - dateFrom.getTime();
      if (diffMs <= 0) {
        setHours(0);
        setTotal(0);
        return;
      }

      const diffHours = diffMs / (1000 * 60 * 60);
      const rounded = Math.ceil(diffHours);

      setHours(rounded);
      setTotal(rounded * cost);
    };

    useEffect(() => {
      calculateValues();
    }, [dateFrom, dateTo]);

    const handleSave = () => {

    }

    return (
        <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
            <ScrollView
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="always"
              >
                <View style={{marginHorizontal: 20, width: '80%'}}>
                    {parkingImages.length > 0 && (
                      <View style={{ marginTop: 20 }}>
                        <ScrollView
                          horizontal
                          pagingEnabled
                          showsHorizontalScrollIndicator={false}
                          style={{ height: 200 }}
                        >
                          {parkingImages.map((img, index) => (
                            <Image
                              key={index}
                              source={{ uri: img.uri }}
                              style={{ width: screenWidth, height: 200, backgroundColor: "red" }}
                              resizeMode="cover"
                            />
                          ))}
                        </ScrollView>
                      </View>
                    )}
                    <Text style={styles.sectionTitle}>Parking Reservation</Text>
                    <Text style={styles.cost}>{`US ${cost} per hour`}</Text>
                    <Text style={styles.comment}>{comment}</Text>

                    <Text style={{ fontWeight: 'bold', fontSize: 16 }}>Details</Text>
                    <View style={styles.amenitiesContainer}>
                      {dataGetAmenitiesRequest?.items
                        ?.filter((item) => amenitiesParkings.includes(item.idAmenity))
                        .map((item) => (
                          <View key={item.idAmenity} style={styles.amenityItem}>
                            <FontAwesomeIcon
                              icon={iconMap[item.icon]}
                              size={24}
                              color="#007bffa3"
                            />
                          </View>
                        ))}
                    </View>

                    <View style={{ flexDirection: "row", gap: 20 }}>

                      <View style={{ flex: 1 }}>
                        <Text>Start Date</Text>
                        <Pressable onPress={() => setOpenFrom(true)} style={styles.dateBox}>
                          <Text>{dateFrom ? dateFrom.toLocaleString() : "Select date & time"}</Text>
                        </Pressable>
                      </View>

                      <View style={{ flex: 1 }}>
                        <Text>End Date</Text>
                        <Pressable onPress={() => setOpenTo(true)} style={styles.dateBox}>
                          <Text>{dateTo ? dateTo.toLocaleString() : "Select date & time"}</Text>
                        </Pressable>
                      </View>

                    </View>

                    <View style={{ marginTop: 20 }}>
                      <View style={styles.rowBetween}>
                        <Text style={styles.hours}>Hours:</Text>
                        <Text style={styles.hours}>{hours}</Text>
                      </View>

                      <View style={styles.rowBetween}>
                        <Text style={styles.total}>Total:</Text>
                        <Text style={styles.total}>US {total}</Text>
                      </View>
                    </View>

                    <Pressable
                      style={styles.buttonSave}
                      onPress={handleSave}
                    >
                      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                        <FontAwesomeIcon icon={faPlus} size={18} color="white" />
                        <Text style={styles.textButton}>Make reservation</Text>
                      </View>
                    </Pressable>

                </View>
            </ScrollView>
            <DateTimePickerModal
              isVisible={openFrom}
              mode="datetime"
              onConfirm={(date) => {
                setOpenFrom(false);
                setDateFrom(date);
              }}
              onCancel={() => setOpenFrom(false)}
            />

            <DateTimePickerModal
              isVisible={openTo}
              mode="datetime"
              onConfirm={(date) => {
                setOpenTo(false);
                setDateTo(date);
              }}
              onCancel={() => setOpenTo(false)}
            />

        </LinearGradient>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    buttonSave: {
        marginVertical: 30,
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 10,
        elevation: 3,
        backgroundColor: '#0064ff',
        width: 'auto',
        alignSelf: 'center',
    },
    textButton: {
        fontSize: 16,
        lineHeight: 21,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: 'white',
    },
    label: { fontSize: 15, fontWeight: "bold" },
    errorText: { color: 'red', marginBottom: 10, fontSize: 16, fontWeight: 'bold' },
    check: { width: 'auto', justifyContent: 'center', marginVertical: 20 },
    item: {
        flex: 1,
        alignItems: 'center',
        margin: 10,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 5,
    },
    checked: {
        backgroundColor: '#007bffa3',
    },
    label2: {
        marginTop: 5,
        fontSize: 14,
        color: '#333',
    },
    image: {
        width: '100%',
        aspectRatio: 3 / 2,
    },
    scroll: {
      paddingVertical: 30,
      alignItems: "center",
    },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', marginVertical: 10 },
    amenitiesContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "flex-start",
      marginVertical: 10,
    },
    amenityItem: {
      marginRight: 12,
      marginBottom: 12,
    },
    dateBox: {
        padding: 12,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        marginTop: 6
    },
    cost: { fontSize: 16, fontWeight: 500 },
    comment: { fontSize: 12, marginVertical: 20 },
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginVertical: 4,
    },
    hours: {
      fontSize: 16,
      fontWeight: 600,
    },
    total: {
      fontSize: 16,
      fontWeight: 600,
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
      gap: 10,
    },
    dateWrapper: {
      flex: 1,
    },
});

export default ParkingReservation