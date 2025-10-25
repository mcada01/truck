import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';

const RegisterDriver = ({ route }) => {
  const { driver } = route.params || {};
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [showVehicle, setShowVehicle] = useState(false);
  const [licenseImage, setLicenseImage] = useState(null);
  const [insuranceImage, setInsuranceImage] = useState(null);
  const [propertyCardImage, setPropertyCardImage] = useState(null);
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(null);
  const [licensePlate, setLicensePlate] = useState('');

  if (!driver) return <Text>No driver data received</Text>;

  const pickImage = async (image) => {

    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Se requieren permisos para acceder a la galería.');
      return;
    }


    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      if (image === 1) setLicenseImage(result.assets[0].uri);
      if (image === 2) setInsuranceImage(result.assets[0].uri);
      if (image === 3) setPropertyCardImage(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!licenseImage && !insuranceImage && !propertyCardImage) {
      alert("Por favor agrega al menos un documento.");
      return;
    }

    const formData = new FormData();
    formData.append("driverId", driver.idUser); // ID del conductor para asociarlo

    if (licenseImage) {
      formData.append("license", {
        uri: licenseImage,
        name: "license.jpg",
        type: "image/jpeg",
      });
    }

    if (insuranceImage) {
      formData.append("insurance", {
        uri: insuranceImage,
        name: "insurance.jpg",
        type: "image/jpeg",
      });
    }

    if (propertyCardImage) {
      formData.append("propertyCard", {
        uri: propertyCardImage,
        name: "property.jpg",
        type: "image/jpeg",
      });
    }

    try {
      const response = await fetch("http://tu-api.com/api/v1/drivers/upload", {
        method: "POST",
        headers: {
          "Content-Type": "multipart/form-data",
          // Si usas token:
          // Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) throw new Error(`Error: ${response.status}`);

      const data = await response.json();
      alert("Documentos enviados exitosamente ✅");
      console.log("Respuesta:", data);

    } catch (error) {
      console.error("Error al enviar imágenes:", error);
      alert("❌ Error al subir los documentos");
    }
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

        <TouchableOpacity onPress={() => setIsDocsOpen(!isDocsOpen)} style={styles.accordionHeader}>
          <Text style={styles.accordionTitle}>Documents {isDocsOpen ? '▲' : '▼'}</Text>
        </TouchableOpacity>

        {isDocsOpen && (
          <View style={styles.accordionContent}>
            <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>License:</Text>
            <Pressable style={styles.uploadButton} onPress={() => pickImage(1)}>
              <Text style={{ color: 'white' }}>Load license</Text>
            </Pressable>
            {licenseImage && (
              <Image
                source={{ uri: licenseImage }}
                style={{ width: 200, height: 120, marginVertical: 10, borderRadius: 10 }}
              />
            )}

            <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Insurance:</Text>
            <Pressable style={styles.uploadButton} onPress={() => pickImage(2)}>
              <Text style={{ color: 'white' }}>Load insurance</Text>
            </Pressable>
            {insuranceImage && (
              <Image
                source={{ uri: insuranceImage }}
                style={{ width: 200, height: 120, marginVertical: 10, borderRadius: 10 }}
              />
            )}

            <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Property card:</Text>
            <Pressable style={styles.uploadButton} onPress={() => pickImage(3)}>
              <Text style={{ color: 'white' }}>Load property</Text>
            </Pressable>
            {propertyCardImage && (
              <Image
                source={{ uri: propertyCardImage }}
                style={{ width: 200, height: 120, marginVertical: 10, borderRadius: 10 }}
              />
            )}
          </View>
        )}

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
