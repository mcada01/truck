import React, { useState, useEffect } from 'react'
import { useAuth } from "../hooks/useAuth";
import { View, Text } from 'react-native';

const RegisterDriver = ({navigation}) => {
    const { user } = useAuth();

    return (<>
        <Text>👤 Driver</Text>
        <Text>Name: {user.first_name} {user.last_name}</Text>
        <Text>Email: {user.email_address}</Text>
        <Text>Email: {user.phone_number}</Text>
        <View>
            <Text>💬 Documents</Text>

        </View>
        <View>
            <Text>💬 Vehicle</Text>

        </View>
    </>)
}

export default RegisterDriver