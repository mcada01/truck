import React, { useState, useEffect } from 'react'
import * as Location from "expo-location"
import { View, TextInput, StyleSheet, Pressable, Text, TouchableOpacity, FlatList, Image, ScrollView, Dimensions } from "react-native"
import Icon from 'react-native-vector-icons/FontAwesome'
import { RadioButton, TextInput as PaperTextInput, Button } from "react-native-paper"
import * as ImagePicker from 'expo-image-picker';
import { DatePickerModal } from "react-native-paper-dates"
import { useDispatch, useSelector } from "react-redux"
import { LinearGradient } from 'expo-linear-gradient'
import Svg, { Path } from 'react-native-svg'
import { faCircleXmark, faWifi, faRestroom, faBed, faPaw } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { createParkingRequest, createParkingReset, updateParkingRequest, updateParkingReset } from "../redux/slices/parkingSlice"
import { addAlert } from "../redux/slices/alertSlice"
import HeaderWave from '../components/HeaderWave'
import { getAmenitiesRequest } from "../redux/slices/amenitySlice"

const RegisterParking = ({setActiveTab, parking, navigation, selectedLocation }) => {
    const API_URL = process.env.EXPO_PUBLIC_API_URL;
    const dispatch = useDispatch();
    const [errorMessage, setErrorMessage] = useState('');
    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [availability, setAvailability] = useState(null);
    const [cost, setCost] = useState(null);
    const [amenitiesParkings, setAmenitiesParkings] = useState([]);
    const [terms, setTerms] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [comment, setComment] = useState('');
    const [parkingImages, setParkingImages] = useState([]);
    const [deleteImages, setDeleteImages] = useState([]);
    const [latitude, setLatitude] = useState(parking?.latitude || null);
    const [longitude, setLongitude] = useState(parking?.longitude || null);
    const [isPublished, setIsPublished] = useState(true);

    const screenWidth = Dimensions.get("window").width;
    const imageSize = (screenWidth / 2) - 20;

    const iconMap = {
      wifi: faWifi,
      restroom: faRestroom,
      bed: faBed,
      paw: faPaw,
    };

    const { dataGetAmenitiesRequest } = useSelector((state) => state.amenities);
    const { errorCreateParkingRequest, dataErrorCreateParkingRequest, dataCreateParkingRequest, dataUpdateParkingRequest, errorUpdateParkingRequest, dataErrorUpdateParkingRequest } = useSelector((state) => state.parkings);

    const toggleAmenity = (id) => {
        setAmenitiesParkings((prev) =>
          prev.includes(id) ? prev.filter((amenityId) => amenityId !== id) : [...prev, id]
        );
    };

    const geocode = async (address: string) => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`,
          {
            headers: {
              'User-Agent': 'truck-app/1.0 (mcada01@yahoo.com.mx)',
              'Accept-Language': 'es',
            },
          }
        );

        const data = await response?.json();

        if (data?.length > 0) {
          return {
            latitude: parseFloat(data[0].lat),
            longitude: parseFloat(data[0].lon),
          };
        } else {
          return null;
        }
      } catch (err) {
        console.error("Geocode error:", err);
        return null;
      }
    };

    const reverseGeocode = async (latitude, longitude) => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          {
            headers: {
              'User-Agent': 'truck-app/1.0 (mcada01@yahoo.com.mx)',
              'Accept-Language': 'es',
            },
          }
        );

        const data = await response.json();

        if (data?.display_name) {
          return data.display_name;
        } else {
          return "";
        }
      } catch (err) {
        console.error("Reverse geocode error:", err);
        return "";
      }
    };

    const SaveParking = async () => {
        let objData = {
          name,
          location,
          availability: Number(availability),
          cost: Number(cost),
          terms: isChecked,
          amenitiesParkings,
          latitude: latitude || null,
          longitude: longitude || null,
          comment: comment || null,
          published: isPublished,
        };

        if (parking) {
            objData = {...objData, newImages: parkingImages.filter(img => img.isNew === true), deleteImages}
        } else {
            objData = {...objData, images: parkingImages}
        }

        if (parking) dispatch(updateParkingRequest({idParking: parking.idParking, parkingData: objData}));
        else dispatch(createParkingRequest(objData));
    };

    const handleSave = () => {
        setErrorMessage('');
        if (!name?.trim()) {
            setErrorMessage('⚠️ Name is required');
            return;
        }

        if (!location?.trim()) {
            setErrorMessage('⚠️ Location is required');
            return;
        }

        if (!availability?.trim()) {
            setErrorMessage('⚠️ Availability is required');
            return;
        }

        if (!cost?.trim()) {
            setErrorMessage('⚠️ Cost is required');
            return;
        }

        if (!isChecked) {
            setErrorMessage('⚠️ You should accept terms and conditions');
            return;
        }

        SaveParking()
    }

    useEffect(() => {
        dispatch(getAmenitiesRequest({
         page: 1,
         offset: 20,
         search: "",
       }));
    }, [])

    useEffect(() => {
        if (parking) {
        console.log(parking)
            const selectedAmenities = parking?.amenitiesParkings?.map(item => {return item.idAmenity});

            setName(parking?.name ?? '');
            setLocation(parking?.location ?? '');
            setAvailability(parking?.availability ?? null);
            setCost(parking?.cost ?? null);
            setAmenitiesParkings(selectedAmenities ?? []);
            setTerms(parking?.terms ?? false);
            setIsChecked(parking?.terms ?? false);
            setComment(parking?.comment ?? '');
            setIsPublished(parking?.published ?? true);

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

    useEffect(() => {
        if (dataUpdateParkingRequest) {
          dispatch(
            addAlert({
              id: Date.now(),
              type: "success",
              title: "✅ Success",
              message: "Parking updated",
              timeout: 5000,
            })
          );
          dispatch(updateParkingReset());
          setTimeout(() => {
              setActiveTab("list");
              navigation.setParams({ from: undefined, selectedLocation: undefined, editingParking: undefined });
          }, 100);
        }
    }, [dataUpdateParkingRequest]);

    useEffect(() => {
        if (errorUpdateParkingRequest) {
          dispatch(
            addAlert({
              id: Date.now(),
              type: "danger",
              title: "❌ Update failed",
              message: dataErrorUpdateParkingRequest,
              timeout: 5000,
            })
          );
          dispatch(updateParkingReset());
        }
    }, [errorUpdateParkingRequest]);

    useEffect(() => {
        if (errorCreateParkingRequest) {
          dispatch(
            addAlert({
              id: Date.now(),
              type: "danger",
              title: "❌ Creation failed",
              message: dataErrorCreateParkingRequest,
              timeout: 3000,
            })
          );
          dispatch(createParkingReset());
        }
    }, [errorCreateParkingRequest])

    useEffect(() => {
        if (dataCreateParkingRequest) {
          dispatch(createParkingReset());
          dispatch(
              addAlert({
                id: Date.now(),
                type: "success",
                title: "✅ Success",
                message: "Parking created",
                timeout: 3000,
              })
          );
          setTimeout(() => {
            setActiveTab("list");
            navigation.setParams({ from: undefined, selectedLocation: undefined, editingParking: undefined });
          }, 100);
        }
    }, [dataCreateParkingRequest]);

    useEffect(() => {
      if (selectedLocation) {
        setLatitude(selectedLocation.latitude);
        setLongitude(selectedLocation.longitude);

        (async () => {
          const address = await reverseGeocode(
            selectedLocation.latitude,
            selectedLocation.longitude
          );
          setLocation(address);
        })();
      }
    }, [selectedLocation]);

    const pickImage = async () => {
      if (parkingImages.length >= 20) {
        alert("You can only upload 20 images.");
        return;
      }

      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        alert('Permissions are required to access gallery.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
      });

      if (!result.canceled) {
        setParkingImages(prev => [...prev, { uri: result.assets[0].uri, isNew: true }]);
      }
    };

    const removeImage = (index) => {
      setParkingImages(prev => {
        const img = prev[index];

        if (!img.isNew && img.idParkingImages) {
          setDeleteImages(d => [...d, img.idParkingImages]);
        }

        return prev.filter((_, i) => i !== index);
      });
    };

    return (
        <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
            <ScrollView
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="always"
              >
                <View style={{marginHorizontal: 20, width: '80%'}}>
                    <TextInput
                        style={styles.field}
                        onChangeText={setName}
                        value={name}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        placeholder="Name"
                        placeholderTextColor="white"/>
                    <TouchableOpacity onPress={() => navigation.navigate('MarkLocation', {editingParkingParam: parking})}>
                      <TextInput
                          style={styles.field}
                          value={location}
                          editable={false}
                          placeholder="Select location on map"
                          placeholderTextColor="white"
                      />
                    </TouchableOpacity>
                    <TextInput
                      style={styles.field}
                      value={availability}
                      onChangeText={(text) => {
                        const numericValue = text.replace(/[^0-9]/g, '');
                        setAvailability(numericValue);
                      }}
                      keyboardType="numeric"
                      inputMode="numeric"
                      autoComplete="off"
                      autoCorrect={false}
                      spellCheck={false}
                      textContentType="none"
                      placeholder="Availability"
                      placeholderTextColor="white"
                    />
                    <TextInput
                      style={styles.field}
                      value={cost}
                      onChangeText={(text) => {
                        const numericValue = text.replace(/[^0-9]/g, '');
                        setCost(numericValue);
                      }}
                      keyboardType="numeric"
                      inputMode="numeric"
                      autoComplete="off"
                      autoCorrect={false}
                      spellCheck={false}
                      textContentType="none"
                      placeholder="Cost"
                      placeholderTextColor="white"
                    />
                    <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
                      <Text style={{ color: 'white' }}>Load Image</Text>
                    </TouchableOpacity>
                    {parkingImages.length > 0 &&
                    <View pointerEvents="box-none">
                        <FlatList
                          data={parkingImages}
                          keyExtractor={(_, index) => index.toString()}
                          numColumns={2}
                          scrollEnabled={false}
                          style={{ marginTop: 15 }}
                          renderItem={({ item, index }) => (
                            <View style={styles.itemWrapper}>
                              <View style={styles.imageWrapper}>
                                <Image
                                  source={{ uri: item.uri }}
                                  style={styles.image}
                                  resizeMode="cover"
                                />

                                <TouchableOpacity
                                  style={styles.deleteButton}
                                  onPress={() => removeImage(index)}
                                >
                                  <Icon name="close" size={18} color="#fff" />
                                </TouchableOpacity>
                              </View>
                            </View>
                          )}
                        />
                    </View>}
                    <TextInput
                        style={styles.field}
                        onChangeText={setComment}
                        value={comment}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        placeholder="Comment"
                        placeholderTextColor="white"/>
                    <TouchableOpacity onPress={() => setIsPublished(!isPublished)} style={styles.check}>
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <Icon name={isPublished ? 'check-square' : 'square-o'} size={24} color="#007bffa3" />
                            <Text style={{ marginLeft: 20 }}>Publish Parking Lot</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setIsChecked(!isChecked)} style={styles.check}>
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <Icon name={isChecked ? 'check-square' : 'square-o'} size={24} color="#007bffa3" />
                            <Text style={{ marginLeft: 20 }}>Accept Terms and Conditions</Text>
                        </View>
                    </TouchableOpacity>
                    <Text style={{ fontWeight: 'bold', fontSize: 16 }}>Details</Text>
                    <FlatList
                      data={dataGetAmenitiesRequest?.items}
                      keyExtractor={(item) => item.idAmenity.toString()}
                      numColumns={4}
                      scrollEnabled={false}
                      renderItem={({ item }) => (
                        <TouchableOpacity
                          style={styles.item}
                          onPress={() => toggleAmenity(item.idAmenity)}
                        >
                          <View style={[styles.checkbox, amenitiesParkings.includes(item.idAmenity) && styles.checked]} />
                          {iconMap[item.icon] && (
                              <FontAwesomeIcon icon={iconMap[item.icon]} size={24} color="#007bffa3" />
                          )}
                          <Text style={styles.label2}>{item.name}</Text>
                        </TouchableOpacity>
                      )}
                    />
                    <Pressable
                        style={styles.buttonSave}
                        onPress={handleSave}>
                        <Text style={styles.textButton}>{parking ? 'Update parking' : 'Create parking'}</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </LinearGradient>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    field: {
        marginBottom: 10,
        padding: 10,
        fontSize: 15,
        alignItems: 'center',
        textAlign: 'center',
        color: "white",
        backgroundColor: "#007bffa3",
        borderRadius: 5,
        width: '100%',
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
    radioGroup: { flexDirection: "row", gap: 10, alignItems: "center" },
    radioRow: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 10,
    },
    radioItem: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 20,
    },
    label: { fontSize: 15, fontWeight: "bold" },
    errorText: { color: 'red', marginBottom: 10, fontSize: 16, fontWeight: 'bold' },
    check: { width: 'auto', justifyContent: 'center', marginVertical: 20 },
    input: {
        textAlign: "center",
        fontSize: 16,
        color: "white",
        backgroundColor: "#007bffa3",
        borderRadius: 5,
        padding: 10,
        marginHorizontal: 5,
    },
    day: { width: 50 },
    month: { width: 50 },
    year: { width: 70 },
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
    uploadButton: {
        backgroundColor: '#007bffa3',
        marginBottom: 10,
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    itemWrapper: {
        flex: 1,
        paddingHorizontal: 5,
        paddingVertical: 5,
    },
    imageWrapper: {
        position: 'relative',
        borderRadius: 10,
        overflow: 'hidden',
        backgroundColor: '#eee',
    },
    image: {
        width: '100%',
        aspectRatio: 3 / 2,
    },
    deleteButton: {
        position: 'absolute',
        top: 6,
        right: 6,
        backgroundColor: 'rgba(0,0,0,0.6)',
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scroll: {
      paddingVertical: 30,
      alignItems: "center",
    },
});

export default RegisterParking