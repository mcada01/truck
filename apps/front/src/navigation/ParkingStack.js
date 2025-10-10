import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ParkingList from '../screens/ParkingList';
import RegisterParking from '../screens/RegisterParking';

const Stack = createStackNavigator();

const ParkingStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="ParkingList"
      component={ParkingList}
      options={{ title: 'Parkings' }}
    />
    <Stack.Screen
      name="CreateParking"
      component={RegisterParking}
      options={{ title: 'Register parking' }}
    />
  </Stack.Navigator>
);

export default ParkingStack;
