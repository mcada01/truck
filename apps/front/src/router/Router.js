import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons';
import Login from '../screens/Login';
import Dashboard from '../screens/Dashboard';
import Register from '../screens/Register';

const Stack = createNativeStackNavigator()

const Router = () => {

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
          <Stack.Screen name="Dashboard" component={Dashboard} />
          <Stack.Screen
            name="Register"
            component={Register}
            options={({ navigation }) => ({
              title: 'Registration form',
              headerRight: () => (
                <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginRight: 15 }}>
                  <FontAwesomeIcon icon={faCircleXmark} size={24} color="black" />
                </TouchableOpacity>
              ),
            })}
          />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Router;
