import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from "../hooks/useAuth.ts";
import { logout } from "../redux/slices/authSlice.ts";
import { useDispatch } from "react-redux";

const Dashboard = ({ navigation }) => {
  const dispatch = useDispatch();
  const { user } = useAuth();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    dispatch(logout());
    navigation.replace('Login')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido 🎉</Text>
      <Text style={styles.subtitle}>{user?.first_name} {user?.last_name}</Text>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 600, marginBottom: 20 },
  subtitle: { fontSize: 18, fontWeight: 400, margin: 20},
  button: { backgroundColor: '#dc3545', padding: 15, borderRadius: 8, width: '80%', alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 600 },
});

export default Dashboard;
