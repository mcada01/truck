import React, {useState, useEffect} from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, Pressable } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import HeaderWave from '../components/HeaderWave'
import { LinearGradient } from 'expo-linear-gradient'
import { useDispatch, useSelector } from "react-redux"
import { forgotPasswordRequest, forgotPasswordReset } from "../redux/slices/userSlice.ts"
import { addAlert } from "../redux/slices/alertSlice.ts"
import {validateEmail} from "../utils/functions"

const ForgotPassword = ({ navigation }) => {
  const [email_address, setEmail_address] = useState("");
  const [errorMessage, setErrorMessage] = useState('');
  const dispatch = useDispatch();

  const { dataForgotPasswordRequest, errorForgotPasswordRequest, dataErrorForgotPasswordRequest } = useSelector((state) => state.users);

  useEffect(() => {
      if (dataForgotPasswordRequest) {
        dispatch(
          addAlert({
            id: Date.now(),
            type: "success",
            title: "Password recovery",
            message: "⚠️ We have sent a recovery email.",
            timeout: 3000,
          })
        );
        dispatch(forgotPasswordReset());
        navigation.replace('Login');
      }
  }, [dataForgotPasswordRequest]);

  useEffect(() => {
      if (errorForgotPasswordRequest) {
        dispatch(
          addAlert({
            id: Date.now(),
            type: "danger",
            title: "❌ Password recovery failed",
            message: dataErrorForgotPasswordRequest,
            timeout: 3000,
          })
        );
        dispatch(forgotPasswordReset());
      }
  }, [errorForgotPasswordRequest]);

  const handleSave = () => {
    dispatch(forgotPasswordRequest({ email_address: email_address }));
  }

  return (
    <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
      <HeaderWave title="" handleOnClick={() => navigation.navigate('Login')} buttonCloseIcon waveColor="#0064ff"/>

      <View style={{marginHorizontal: 20, width: '80%', marginVertical: 100}}>
        <Text style={styles.title}>Please enter your data to recover the password</Text>
        <TextInput
            style={styles.field}
            keyboardType="email-address"
            onChangeText={(text) => {
                  setEmail_address(text);
                  if (!validateEmail(text)) {
                    setErrorMessage("⚠️ Invalid email format");
                  } else {
                    setErrorMessage("");
                  }
                }}
            value={email_address}
            autoComplete="off"
            autoCorrect={false}
            spellCheck={false}
            placeholder="E-Mail"
            placeholderTextColor="white"/>
        <Pressable
            style={styles.buttonSave}
            onPress={handleSave}>
            <Text style={styles.textButton}>Send</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 600, marginBottom: 20 },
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
  textButton: {
      fontSize: 16,
      lineHeight: 21,
      fontWeight: 'bold',
      letterSpacing: 0.25,
      color: 'white',
  },
});

export default ForgotPassword;
