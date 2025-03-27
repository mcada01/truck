import React, {useState, useEffect} from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, Pressable } from 'react-native'
import { useRoute } from '@react-navigation/native';
import Svg, { Path } from 'react-native-svg'
import HeaderWave from '../components/HeaderWave'
import { LinearGradient } from 'expo-linear-gradient'
import { useDispatch, useSelector } from "react-redux"
import { recoverPasswordRequest, recoverPasswordReset } from "../redux/slices/userSlice.ts"
import { addAlert } from "../redux/slices/alertSlice.ts"

const RecoverPassword = ({ navigation }) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState('');
  const dispatch = useDispatch();
  const route = useRoute();

  const { dataRecoverPasswordRequest, errorRecoverPasswordRequest, dataErrorRecoverPasswordRequest } = useSelector((state) => state.users);

  useEffect(() => {
      if (dataRecoverPasswordRequest) {
        dispatch(
          addAlert({
            id: Date.now(),
            type: "success",
            title: "Password recovery",
            message: "✅ Password recovery success.",
            timeout: 3000,
          })
        );
        dispatch(recoverPasswordReset());
        navigation.replace('Login');
      }
  }, [dataRecoverPasswordRequest]);

  useEffect(() => {
      if (errorRecoverPasswordRequest) {
        dispatch(
          addAlert({
            id: Date.now(),
            type: "danger",
            title: "❌ Password recovery failed",
            message: dataErrorRecoverPasswordRequest,
            timeout: 3000,
          })
        );
        dispatch(forgotPasswordReset());
      }
  }, [errorRecoverPasswordRequest]);

  const handleSave = () => {
    setErrorMessage('');
    console.log('token: ', route.params?.token)
    if (password !== confirmPassword) {
        setErrorMessage('❌ Password does not match the confirmation');
        return;
    }
    dispatch(recoverPasswordRequest({ password: password, token: route.params?.token || '' }));
  }

  return (
    <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
      <HeaderWave title="" handleOnClick={() => navigation.navigate('Login')} buttonCloseIcon waveColor="#0064ff"/>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      <View style={{marginHorizontal: 20, width: '80%', marginVertical: 100}}>
        <Text style={styles.title}>Enter your data to recover password</Text>
        <TextInput
            style={styles.field}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            autoComplete="off"
            autoCorrect={false}
            spellCheck={false}
            textContentType="none"
            placeholderTextColor="white"/>
        <TextInput
            style={styles.field}
            placeholder="Confirm Password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            autoComplete="off"
            autoCorrect={false}
            spellCheck={false}
            textContentType="none"
            placeholderTextColor="white"/>
        <Pressable style={styles.buttonSave} onPress={handleSave}>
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

export default RecoverPassword;
