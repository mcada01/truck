import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { TouchableOpacity, View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons';
import Svg, { Path } from 'react-native-svg';
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice.ts";
import Login from '../screens/Login';
import Dashboard from '../screens/Dashboard';
import Register from '../screens/Register';

const Stack = createNativeStackNavigator()

const CurvedHeader = () => (
  <View style={{ backgroundColor: "#f8f9fa" }}>
      <Svg height="100" width="100%" viewBox="0 0 1440 320">
        <Path
          fill="#0064ff"
          d="M0,256L60,266.7C120,277,240,299,360,272C480,245,600,171,720,149.3C840,128,960,160,1080,192C1200,224,1320,256,1380,272L1440,288L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
        />
      </Svg>
  </View>
);

const Router = () => {
const dispatch = useDispatch();

const handleLogout = () => {
    localStorage.removeItem("access_token");
    dispatch(logout());
    navigation.navigate('Login')
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{
                                                      headerTintColor: '#ffffff',
                                                      headerTitleStyle: { fontWeight: 600 },
                                                      headerBackground: () => <CurvedHeader />,
                                                      headerStyle: { height: 80 },
                                                    }}>
          <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
          <Stack.Screen name="Dashboard"
            component={Dashboard}
            options={({ navigation }) => ({
                 title: 'Dashboard',
                 headerRight: () => (
                   <TouchableOpacity onPress={handleLogout} style={{ marginRight: 15, padding: 5, borderRadius: 8, width: 'auto' }}>
                     <Text style={{color: 'white', fontSize: 12, fontWeight: 500}}>Sign up</Text>
                   </TouchableOpacity>
                 ),
               })}/>
          <Stack.Screen
            name="Register"
            component={Register}
            options={({ navigation }) => ({
              title: 'Registration form',
              headerRight: () => (
                <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginRight: 15 }}>
                  <FontAwesomeIcon icon={faCircleXmark} size={24} color="white" />
                </TouchableOpacity>
              ),
            })}
          />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Router;
