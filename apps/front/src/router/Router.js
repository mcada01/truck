import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Linking } from 'react-native';
import Login from '../screens/Login';
import Dashboard from '../screens/Dashboard';
import Register from '../screens/Register';
import ForgotPassword from '../screens/ForgotPassword';
import RecoverPassword from '../screens/RecoverPassword';
import RegisterVehicle from '../screens/RegisterVehicle';
import MarkLocation from '../screens/MarkLocation';
import ParkingReservation from '../screens/ParkingReservation';

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: ['exp://', 'myapp://'],
  config: {
    screens: {
      Login: 'login',
      Dashboard: 'dashboard',
      Register: 'register',
      ForgotPassword: 'forgotPassword',
      RecoverPassword: 'recoverPassword/:token',
      Parking: 'parking',
      RegisterVehicle: 'registerVehicle',
      MarkLocation: 'markLocation',
      ParkingReservation: 'parkingReservation',
    },
  },
};

const Router = () => {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Dashboard" component={Dashboard} options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{ headerShown: false }} />
        <Stack.Screen name="RecoverPassword" component={RecoverPassword} options={{ headerShown: false }} />
        <Stack.Screen name="RegisterVehicle" component={RegisterVehicle} />
        <Stack.Screen name="MarkLocation" component={MarkLocation} />
        <Stack.Screen name="ParkingReservation" component={ParkingReservation} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Router;
