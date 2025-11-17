import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown'
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch, useSelector } from "react-redux"
import { saveVehicleRequest, saveVehicleReset } from "../redux/slices/vehicleSlice"
import { addAlert } from "../redux/slices/alertSlice"

const RegisterVehicle = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { driver } = route.params || null;
  const [showVehicle, setShowVehicle] = useState(false);
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(null);
  const [licensePlate, setLicensePlate] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [availableModels, setAvailableModels] = useState([]);

  const brandsList = [
    {name: 'Toyota', id: 'Toyota'},
    {name: 'Honda', id: 'Honda'},
    {name: 'Chevrolet', id: 'Chevrolet'},
    {name: 'Ford', id: 'Ford'},
    {name: 'Nissan', id: 'Nissan'},
    {name: 'Hyundai', id: 'Hyundai'},
    {name: 'Kia', id: 'Kia'},
    {name: 'Mazda', id: 'Mazda'},
    {name: 'Volkswagen', id: 'Volkswagen'},
    {name: 'Renault', id: 'Renault'},
    {name: 'Peugeot', id: 'Peugeot'},
    {name: 'Suzuki', id: 'Suzuki'},
    {name: 'Mitsubishi', id: 'Mitsubishi'},
    {name: 'BMW', id: 'BMW'},
    {name: 'Mercedes-Benz', id: 'Mercedes-Benz'},
    {name: 'Audi', id: 'Audi'},
    {name: 'Jeep', id: 'Jeep'},
    {name: 'Subaru', id: 'Subaru'},
    {name: 'Volvo', id: 'Volvo'},
    {name: 'Fiat', id: 'Fiat'},
  ];

  const modelsList = {
    Toyota: ["Corolla", "Yaris", "Hilux", "RAV4", "Prado"],
    Honda: ["Civic", "Accord", "CR-V", "Fit", "HR-V"],
    Chevrolet: ["Spark", "Sail", "Onix", "Tracker", "Captiva"],
    Ford: ["Fiesta", "Focus", "Escape", "Ranger", "Explorer"],
    Nissan: ["March", "Sentra", "Versa", "X-Trail", "Frontier"],
    Hyundai: ["i10", "i20", "Elantra", "Tucson", "Santa Fe"],
    Kia: ["Picanto", "Rio", "Sportage", "Sorento", "Cerato"],
    Mazda: ["Mazda 2", "Mazda 3", "CX-3", "CX-5", "BT-50"],
    Volkswagen: ["Gol", "Polo", "Virtus", "Tiguan", "Jetta"],
    Renault: ["Sandero", "Logan", "Duster", "Stepway", "Kwid"],
    Peugeot: ["208", "301", "308", "2008", "3008", "5008"],
    Suzuki: ["Swift", "Baleno", "Vitara", "Jimny", "S-Cross", "Celerio"],
    Mitsubishi: ["Mirage", "L200", "Outlander", "Eclipse Cross", "ASX", "Montero Sport"],
    BMW: ["Series 1", "Series 3", "Series 5", "X1", "X3", "X5", "X6"],
    "Mercedes-Benz": ["A-Class", "C-Class", "E-Class", "GLA", "GLC", "GLE"],
    Audi: ["A1", "A3", "A4", "A6", "Q2", "Q3", "Q5", "Q7"],
    Jeep: ["Renegade", "Compass", "Cherokee", "Wrangler", "Gladiator", "Grand Cherokee"],
    Subaru: ["Impreza", "Forester", "Outback", "XV", "WRX", "Crosstrek"],
    Volvo: ["XC40", "XC60", "XC90", "S60", "V60", "C40"],
    Fiat: ["Mobi", "Uno", "Argo", "Cronos", "Pulse", "Toro", "500"],
  };

  const { errorSaveVehicleRequest, dataErrorSaveVehicleRequest, dataSaveVehicleRequest } = useSelector((state) => state.vehicles);

  if (!driver) return <Text>No driver data received</Text>;

  useEffect(() => {
      if (errorSaveVehicleRequest) {
        dispatch(
          addAlert({
            id: Date.now(),
            type: "danger",
            title: "❌ Submit failed",
            message: dataErrorSaveVehicleRequest,
            timeout: 3000,
          })
        );
        dispatch(saveVehicleReset());
      }
  }, [errorSaveVehicleRequest])

  useEffect(() => {
      if (dataSaveVehicleRequest) {
        dispatch(saveVehicleReset());
        dispatch(
            addAlert({
              id: Date.now(),
              type: "success",
              title: "✅ Success",
              message: "Vehicle saved",
              timeout: 3000,
            })
        );
        setTimeout(() => {
          navigation.goBack();
        }, 100);
      }
  }, [dataSaveVehicleRequest]);

  useEffect(() => {
    if (driver?.vehicle) {
        setBrand(driver.vehicle?.brand);
        setAvailableModels(
            modelsList[driver.vehicle?.brand]?.map((m) => ({ name: m, id: m })) || []
        );
        setModel(driver.vehicle?.model);
        setYear(driver.vehicle?.year);
        setLicensePlate(driver.vehicle?.licensePlate);
    }
  }, [])

  const SaveVehicle = async () => {
      const objData = {
        brand,
        model,
        year: Number(year),
        licensePlate,
        idUser: driver?.idUser,
      };

       dispatch(saveVehicleRequest({vehicleData: objData, idVehicle: driver.vehicle?.idVehicle || null}));
  };

  const handleSubmit = async () => {
    setErrorMessage('');
    if (!brand?.trim()) {
        setErrorMessage('⚠️ Brand is required');
        return;
    }

    if (!model?.trim()) {
        setErrorMessage('⚠️ Model is required');
        return;
    }

    if (!year?.trim()) {
        setErrorMessage('⚠️ Year is required');
        return;
    }

    if (!licensePlate?.trim()) {
        setErrorMessage('⚠️ License plate is required');
        return;
    }

    SaveVehicle()
  };

  return (
    <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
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
                  <Dropdown
                    style={styles.dropdown}
                    containerStyle={{ flex: 1 }}
                    placeholderStyle={styles.placeholderDropdown}
                    selectedTextStyle={styles.selectedTextDropdown}
                    data={brandsList}
                    maxHeight={300}
                    labelField="name"
                    valueField="id"
                    placeholder="Select brand..."
                    value={brand}
                    onChange={(item) => {
                      setBrand(item.id);
                      setAvailableModels(
                        modelsList[item.id]?.map((m) => ({ name: m, id: m })) || []
                      );
                      setModel("");
                    }}
                  />
                </View>

                <View style={styles.halfInput}>
                  <Dropdown
                    style={styles.dropdown}
                    placeholderStyle={styles.placeholderDropdown}
                    selectedTextStyle={styles.selectedTextDropdown}
                    data={availableModels}
                    maxHeight={300}
                    labelField="name"
                    valueField="id"
                    placeholder="Select model..."
                    value={model}
                    onChange={(item) => {
                      setModel(item.id);
                    }}
                    disable={availableModels.length === 0}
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
        <Text style={styles.textButton}>Save</Text>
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
  dropdown: { height: 50, backgroundColor: '#007bffa3', marginBottom: 10, borderRadius: 8, alignSelf: 'stretch' },
  placeholderDropdown: { color: "white", paddingHorizontal: 10 },
  selectedTextDropdown: {  color: "white", paddingHorizontal: 10, textAlign: "center" },
  errorText: { color: 'red', marginBottom: 10, fontSize: 16, fontWeight: 'bold' },
});

export default RegisterVehicle;
