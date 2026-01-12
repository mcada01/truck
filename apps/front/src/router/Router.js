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
import PaymentSuccess from '../screens/PaymentSuccess';
import PaymentCancel from '../screens/PaymentCancel';
import HistoricDetail from '../screens/HistoricDetail';

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: ['truck://', 'exp://'],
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
      PaymentSuccess: 'paymentSuccess',
      PaymentCancel: 'paymentCancel',
      HistoricDetail: 'historicDetail',
    },
  },
};

const headerProperties = {
    headerStyle: { backgroundColor: '#000' },
    headerTintColor: '#fff',
    headerTitleAlign: 'center',
}

const Router = () => {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Dashboard" component={Dashboard} options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{ headerShown: false }} />
        <Stack.Screen name="RecoverPassword" component={RecoverPassword} options={{ headerShown: false }} />
        <Stack.Screen name="RegisterVehicle" component={RegisterVehicle} options={{...headerProperties, title: 'Register Vehicle' }} />
        <Stack.Screen name="MarkLocation" component={MarkLocation} options={{...headerProperties, title: 'Mark Location' }} />
        <Stack.Screen name="ParkingReservation" component={ParkingReservation} options={{...headerProperties, title: 'Parking Reservation' }} />
        <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} options={{ headerShown: false }} />
        <Stack.Screen name="PaymentCancel" component={PaymentCancel} options={{ headerShown: false }} />
        <Stack.Screen name="HistoricDetail" component={HistoricDetail} options={{...headerProperties, title: 'Historic Detail' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Router;
