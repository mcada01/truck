import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { useAuth } from "../hooks/useAuth.ts"
import { useDispatch } from "react-redux"
import { logout } from "../redux/slices/authSlice.ts"
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faShop, faCompass, faMessage, faHouse } from '@fortawesome/free-solid-svg-icons'
import { WebView } from 'react-native-webview';
import ParkingStack from '../navigation/ParkingStack';

const Tab = createBottomTabNavigator();

const Dashboard = ({ navigation }) => {
  const { user } = useAuth();
  const dispatch = useDispatch();

  const handleLogout = () => {
    AsyncStorage.removeItem("access_token");
    dispatch(logout());
    navigation.navigate('Login')
  }

  const ExploreScreen = () => (
    <View style={styles.container}>
      <WebView
          style={{ flex: 1 }}
          source={{ uri: 'https://www.google.com/maps' }}
      />
    </View>
  )

  const ParkingScreen = () => (
//    <View style={styles.screen}>
//      <Text>🔎 Search</Text>
//    </View>
    navigation.replace('Parking')
  )

  const ProfileScreen = () => (
    <View style={styles.screen}>
      <Text>👤 Profile</Text>
    </View>
  )

  const HistoryScreen = () => (
    <View style={styles.screen}>
      <Text>💬 History</Text>
    </View>
  )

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
      <Tab.Screen name="Parkings" component={ParkingStack} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: {
      flex: 1,
  },
});

export default Dashboard;
