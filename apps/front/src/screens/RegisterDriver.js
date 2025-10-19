import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'
import Svg, { Path } from 'react-native-svg'
import { Button } from "react-native-paper"

const RegisterDriver = ({ route, navigation }) => {
    const { driver } = route.params || {};

    if (!driver) return <Text>No driver data received</Text>;

    const handleSave = () => { }

    return (
        <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
            <View style={{ padding: 20 }}>
              <Text style={{ fontSize: 20 }}>👤 Driver</Text>

              <Text>Name: {driver.first_name} {driver.last_name}</Text>
              <Text>Email: {driver.email_address}</Text>
              <Text>Phone: {driver.phone_number || "No registrado"}</Text>

              <View style={{ marginTop: 20 }}>
                <Text style={{ fontWeight: "bold", fontSize: 20 }}>📄 Documents</Text>
              </View>

              <View style={{ marginTop: 20 }}>
                <Text style={{ fontWeight: "bold", fontSize: 20 }}>🚗 Vehicle</Text>
              </View>
            </View>
            <Pressable
                style={styles.buttonSave}
                onPress={handleSave}>
                <Text style={styles.textButton}>Update documents and vehicle</Text>
            </Pressable>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-start' },
    buttonSave: {
        marginVertical: 30,
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 10,
        elevation: 3,
        backgroundColor: '#0064ff',
        width: 'auto',
        alignSelf: 'center',
    },
});

export default RegisterDriver