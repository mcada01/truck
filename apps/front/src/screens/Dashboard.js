import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useAuth } from "../hooks/useAuth.ts";


const Dashboard = ({ navigation }) => {
  const { user } = useAuth();

  return (
    <View style={styles.container}>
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
