import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';

const RegisterDriver = ({ route }) => {
  const { driver } = route.params || {};
  const [showVehicle, setShowVehicle] = useState(false);
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(null);
  const [licensePlate, setLicensePlate] = useState('');

  if (!driver) return <Text>No driver data received</Text>;

  const handleSubmit = async () => {

  };

  return (
    <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>👤 Driver</Text>
        <View style={styles.driverContent}>
            <Text>Name: {driver.first_name} {driver.last_name}</Text>
            <Text>Email: {driver.email_address}</Text>
            <Text>Phone: {driver.phone_number || 'No registrado'}</Text>
        </View>

        <TouchableOpacity onPress={() => setShowVehicle(!showVehicle)} style={styles.accordionHeader}>
          <Text style={styles.accordionTitle}>Vehicle {showVehicle ? "▲" : "▼"}</Text>
        </TouchableOpacity>

        {showVehicle && (
          <View style={styles.accordionContent}>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Brand</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter brand"
                  value={brand}
                  onChangeText={(text) => setBrand(text)}
                />
              </View>

              <View style={styles.halfInput}>
                <Text style={styles.label}>Model</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter model"
                  value={model}
                  onChangeText={(text) => setModel(text)}
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Year</Text>
                <TextInput
                  style={styles.input}
                  placeholder="YYYY"
                  keyboardType="numeric"
                  value={year}
                  onChangeText={(text) => {
                    const numericValue = text.replace(/[^0-9]/g, '');
                    setYear(numericValue);
                  }}
                />
              </View>

              <View style={styles.halfInput}>
                <Text style={styles.label}>License Plate</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter plate"
                  value={licensePlate}
                  onChangeText={(text) => setLicensePlate(text)}
                />
              </View>
            </View>
          </View>
        )}

      </View>

      <Pressable style={styles.buttonSave} onPress={handleSubmit}>
        <Text style={styles.textButton}>Submit</Text>
      </Pressable>

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-start' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  accordionHeader: { marginTop: 20, paddingVertical: 10 },
  accordionTitle: { fontSize: 20, fontWeight: 'bold' },
  accordionContent: { backgroundColor: '#fff', padding: 15, borderRadius: 10 },
  uploadButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: 150,
  },
  buttonSave: {
    marginVertical: 30,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    backgroundColor: '#0064ff',
    alignSelf: 'center',
  },
  textButton: { color: '#fff', fontWeight: 'bold' },
  field: {
      marginBottom: 10,
      padding: 10,
      fontSize: 15,
      alignItems: 'center',
      textAlign: 'center',
      color: "white",
      backgroundColor: "#007bffa3",
      borderRadius: 5,
      width: '100%',
  },
  row: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 10,
  },
  halfInput: {
      flex: 1,
      marginHorizontal: 5,
  },
  input: {
      borderWidth: 1,
      borderColor: "#ccc",
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: 8,
      backgroundColor: "#fff",
  },
  label: {
      marginBottom: 5,
      fontWeight: "bold",
  },
  driverContent: { padding: 15, borderRadius: 10 },
});

export default RegisterDriver;
