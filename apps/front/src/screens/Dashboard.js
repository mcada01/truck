import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Button, Image, Modal, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { useAuth } from "../hooks/useAuth";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faShop, faCompass, faMessage, faHouse, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { WebView } from 'react-native-webview';
import ParkingList from './ParkingList';
import RegisterParking from './RegisterParking';
import RegisterVehicle from './RegisterVehicle';
import DriverList from './DriverList';
import HistoryList from './HistoryList';
import { getParkingsRequest } from "../redux/slices/parkingSlice";
import {hasPermission} from "../utils/functions"

const Tab = createBottomTabNavigator();

const ExploreScreen = ({ navigation }) => {
    const dispatch = useDispatch();
    const { dataGetParkingsRequest } = useSelector((state) => state.parkings);
    const [selectedParking, setSelectedParking] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        dispatch(getParkingsRequest({
         page: 1,
         offset: 20,
         search: "",
       }));
    }, [])

    const initialRegion = {
        latitude: 6.2697325,
        longitude: -75.6025597,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
    };

    return (
      <View style={styles.container}>
          <MapView style={styles.map} initialRegion={initialRegion} >
              {Array.isArray(dataGetParkingsRequest?.items) &&
                dataGetParkingsRequest.items
                  .filter((p) => p.latitude)
                  .map((parking) => (
                    <Marker
                      key={parking.idParking}
                      coordinate={{
                        latitude: Number(parking.latitude),
                        longitude: Number(parking.longitude),
                      }}
                      onPress={() => setSelectedParking(parking)}
                    >
                      <Image
                          source={require("../../assets/logo.png")}
                          style={{ width: 40, height: 40, resizeMode: "contain" }}
                        />
                    </Marker>
                  ))}
          </MapView>

          <Modal
            visible={!!selectedParking}
            transparent
            animationType="fade"
            onRequestClose={() => setSelectedParking(null)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalCard}>
                <Text style={styles.modalTitle}>Parking: {selectedParking?.name}</Text>
                <Text style={styles.modalText}>Cost: ${selectedParking?.cost}</Text>
                <Text style={styles.modalText}>
                  Availability: {selectedParking?.availability ?? "N/A"}
                </Text>
                <Text style={styles.modalText}>
                  Amenities: {selectedParking?.amenitiesParkings
                    ?.map(item => item.amenity?.name)
                    .join(", ") || "N/A"}
                </Text>

                <Button
                  title="Close"
                  onPress={() => setSelectedParking(null)}
                />
              </View>
            </View>
          </Modal>

      </View>
    );
}

const HistoryScreen = ({ navigation, route }) => {

return (
  <View style={{ flex: 1 }}>
    <View style={styles.submenu}>
      <Text style={{ flex: 1, padding: 10, textAlign: 'center', fontWeight: 600, color: '#000' }}>Parking List</Text>
    </View>

    <HistoryList navigation={navigation} />
  </View>
)};

const ProfileScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [returnTab, setReturnTab] = useState(true);

  if (user?.role?.name !== 'Super Admin') {
      return (
      <View style={{ flex: 1, marginTop: 80 }}>
        <RegisterVehicle
          navigation={navigation}
          route={{ params: { driver: user, fromProfile: true } }}
        />
      </View>
      );
  }

  useEffect(() => {
      const unsubscribe = navigation.addListener("focus", () => {
        setReturnTab(true);
      });

      return unsubscribe;
  }, [navigation]);

  if (user?.role?.name !== 'Super Admin') return null;

  return (
      <View style={{ flex: 1 }}>
        {returnTab && <DriverList navigation={navigation} setReturnTab={setReturnTab}/>}
      </View>
  );
};

const ParkingScreen = ({ navigation, route }) => {
  const { user } = useAuth();
  const selectedLocation = route.params?.selectedLocation;
  const editingParkingParam = route.params?.editingParking;
  const [activeTab, setActiveTab] = useState("list");
  const [editingParking, setEditingParking] = useState(null);

  useEffect(() => {
    if (selectedLocation) {
      setActiveTab("create");
    }
  }, [selectedLocation]);

  useEffect(() => {
    if (editingParkingParam) {
      setEditingParking(editingParkingParam);
    }
  }, [editingParkingParam]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("blur", () => {
      setActiveTab("list");
      setEditingParking(null);
      navigation.setParams({ selectedLocation: undefined, editingParking: undefined, from: undefined });
    });

    return unsubscribe;
  }, [navigation, route.params]);

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.submenu}>
        <Button
          title="🅿️ List"
          onPress={() => {setActiveTab("list");navigation.setParams({ from: undefined, selectedLocation: undefined, editingParking: undefined });}}
          color={activeTab === "list" ? "#007bff" : "gray"}
        />
        {hasPermission(user, 'create-parking') && <Button
          title="New parking"
          onPress={() => {setEditingParking(null);setActiveTab("create");navigation.setParams({ from: undefined, selectedLocation: undefined, editingParking: undefined });}}
          color={activeTab === "create" ? "#007bff" : "gray"}
        />}
      </View>

      {activeTab === "list" ? <ParkingList navigation={navigation} setActiveTab={setActiveTab} setEditingParking={setEditingParking}/> : <RegisterParking setActiveTab={setActiveTab} parking={editingParking} navigation={navigation} selectedLocation={selectedLocation}/>}
    </View>
  );
};

const LogoutScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("access_token");
    dispatch(logout());
    navigation.replace('Login');
  };

  return (
    <View style={styles.screen}>
      <Text style={{ marginBottom: 10 }}>Do you want to log out?</Text>
      <Button title="Log out" onPress={handleLogout} color="red" />
    </View>
  );
};

const Dashboard = ({ navigation }) => {

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let icon;
          switch (route.name) {
            case 'Explore':
              icon = faCompass;
              break;
            case 'History':
              icon = faMessage;
              break;
            case 'Parkings':
              icon = faShop;
              break;
            case 'Profile':
              icon = faHouse;
              break;
            case 'Logout':
              icon = faRightFromBracket;
              break;
          }
          return <FontAwesomeIcon icon={icon} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0064ff',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Parkings"
        component={ParkingScreen}
        listeners={{
        blur: (e) => {
          navigation.setParams({ from: undefined, selectedLocation: undefined, editingParking: undefined });
        },
      }}/>
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Logout" component={LogoutScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { marginTop: 40, flex: 1 },
  submenu: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
    marginHorizontal: 20,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  map: { flex: 1 },
  modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "center",
      alignItems: "center",
  },
  modalCard: {
      width: 260,
      padding: 20,
      backgroundColor: "white",
      borderRadius: 15,
      elevation: 8,
  },
  modalTitle: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 10,
  },
  modalText: {
      fontSize: 14,
      marginBottom: 5,
  }
});

export default Dashboard;
