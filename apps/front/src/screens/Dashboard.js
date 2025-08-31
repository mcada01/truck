import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { useAuth } from "../hooks/useAuth.ts"
import { useDispatch } from "react-redux"
import { logout } from "../redux/slices/authSlice.ts"
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faShop, faCompass, faMessage, faHouse } from '@fortawesome/free-solid-svg-icons'
//import MapView, { Marker } from 'react-native-maps';
import { WebView } from 'react-native-webview';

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
    <View style={styles.screen}>
      <Text>🔎 Search</Text>
    </View>
  )

  const ProfileScreen = () => (
    <View style={styles.screen}>
      <Text>👤 Profile</Text>
    </View>
  )

  const MessagesScreen = () => (
    <View style={styles.screen}>
      <Text>💬 Messages</Text>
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
            case 'Messages':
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
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Parkings" component={ParkingScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: {
      flex: 1,
  },
//  map: {
//      width: Dimensions.get('window').width,
//      height: Dimensions.get('window').height,
//  },
});

export default Dashboard;
