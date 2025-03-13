import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { TouchableOpacity, View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons';
import Svg, { Path } from 'react-native-svg';
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice.ts";
import AsyncStorage from '@react-native-async-storage/async-storage';
import Login from '../screens/Login';
import Dashboard from '../screens/Dashboard';
import Register from '../screens/Register';

const Stack = createNativeStackNavigator();

const Router = () => {
  const dispatch = useDispatch();

  const handleLogout = () => {
      localStorage.removeItem("access_token");
      dispatch(logout());
      navigation.navigate('Login')
    }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen
          name="Dashboard"
          component={Dashboard}
          options={({ navigation }) => ({
            title: 'Dashboard',
            headerRight: () => (
              <TouchableOpacity onPress={handleLogout} style={{ marginRight: 15, padding: 5, borderRadius: 8 }}>
                <Text style={{ color: 'white', fontSize: 12, fontWeight: '500' }}>Logout</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen name="Register" component={Register} options={{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Router;
