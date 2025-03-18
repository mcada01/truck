import React from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { useAuth } from "../hooks/useAuth.ts"
import Svg, { Path } from 'react-native-svg'
import { useDispatch } from "react-redux"
import { logout } from "../redux/slices/authSlice.ts"
import AsyncStorage from '@react-native-async-storage/async-storage'
import HeaderWave from '../components/HeaderWave'

const Dashboard = ({ navigation }) => {
  const { user } = useAuth();
  const dispatch = useDispatch();

  const handleLogout = () => {
        AsyncStorage.removeItem("access_token");
        dispatch(logout());
        navigation.navigate('Login')
  }

  return (
    <View style={styles.container}>
      <HeaderWave title="Dashboard" handleOnClick={handleLogout} buttonText="Sign up" waveColor="#0064ff"/>
      <Image source={require('../../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Bienvenido 🎉</Text>
      <Text style={styles.subtitle}>{user?.first_name} {user?.last_name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa' },
  logo: { width: 150, height: 150, marginBottom: 20, resizeMode: 'contain' },
  title: { fontSize: 24, fontWeight: 600, marginBottom: 20 },
  subtitle: { fontSize: 18, fontWeight: 400, margin: 20},
});

export default Dashboard;
