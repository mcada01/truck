import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useAuth } from "../hooks/useAuth";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faShop, faCompass, faMessage, faHouse } from '@fortawesome/free-solid-svg-icons';
import { WebView } from 'react-native-webview';
import ParkingList from './ParkingList';
import RegisterParking from './RegisterParking';
import DriverList from './DriverList';
import RegisterDriver from './RegisterDriver'

const Tab = createBottomTabNavigator();

const ExploreScreen = () => (
  <View style={styles.container}>
    <WebView style={{ flex: 1 }} source={{ uri: 'https://www.google.com/maps' }} />
  </View>
);

const HistoryScreen = () => (
  <View style={styles.screen}>
    <Text>💬 Historial</Text>
  </View>
);

const ProfileScreen = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("list");

  return (
      <View style={{ flex: 1 }}>
        <View style={styles.submenu}>
          <Button
            title="🅿️ List"
            onPress={() => setActiveTab("list")}
            color={activeTab === "list" ? "#007bff" : "gray"}
          />
          <Button
            title="Add documents and vehicle"
            onPress={() => setActiveTab("create")}
            color={activeTab === "create" ? "#007bff" : "gray"}
          />
        </View>

        {activeTab === "list" ? <DriverList /> : <RegisterDriver />}
      </View>
  );
};

const ParkingScreen = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("list");

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.submenu}>
        <Button
          title="🅿️ List"
          onPress={() => setActiveTab("list")}
          color={activeTab === "list" ? "#007bff" : "gray"}
        />
        {user?.role?.name === 'Super Admin' && <Button
          title="New parking"
          onPress={() => setActiveTab("create")}
          color={activeTab === "create" ? "#007bff" : "gray"}
        />}
      </View>

      {activeTab === "list" ? <ParkingList /> : <RegisterParking />}
    </View>
  );
};

const Dashboard = ({ navigation }) => {
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("access_token");
    dispatch(logout());
    navigation.navigate('Login');
  };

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
          }
          return <FontAwesomeIcon icon={icon} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0064ff',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Parkings" component={ParkingScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { flex: 1 },
  submenu: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
});

export default Dashboard;
