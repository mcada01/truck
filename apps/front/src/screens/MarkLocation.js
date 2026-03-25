import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";

const MarkLocation = ({ navigation, route }) => {
  const editingParkingParam = route.params?.editingParkingParam;
  const initialRegion = {
    latitude: 6.2697325,
    longitude: -75.6025597,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  const [marker, setMarker] = useState(null);

  const handleSelectLocation = (e) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setMarker({ latitude, longitude });
  };

  const saveLocation = () => {
    if (!marker) return;

    navigation.navigate("Dashboard", {
      screen: "Parkings",
      params: {
        selectedLocation: marker,
        from: "MarkLocation",
        editingParking: editingParkingParam,
      }
    });
  };


  return (
    <View style={{ flex: 1, marginBottom: 50 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={initialRegion}
        onPress={handleSelectLocation}
      >
        {marker && <Marker coordinate={marker} />}
      </MapView>

      <View style={styles.footer}>
        <Button title="Save Location" onPress={saveLocation} style={styles.save}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    position: "absolute",
    bottom: 20,
    width: "100%",
    paddingHorizontal: 20,
  },
  save: {
    color: "white",
    backgroundColor: "#007bffa3",
    borderRadius: 5,
  },
});

export default MarkLocation;