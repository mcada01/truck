import React, { useState,  useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import Icon from 'react-native-vector-icons/FontAwesome';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircleUser } from '@fortawesome/free-solid-svg-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from "react-redux";
import { loginRequest, loginReset } from "../redux/slices/userSlice";
import { addAlert } from "../redux/slices/alertSlice";
import ModalTerms from '../components/ModalTerms'

const { width, height } = Dimensions.get('window');

const Login = ({navigation}) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [showTermsModal, setShowTermsModal] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const dispatch = useDispatch();

    const { dataLoginRequest, errorLoginRequest, dataErrorLoginRequest } = useSelector((state) => state.users);

    const handleLogin = () => {
        setErrorMessage('');
        if (!username.trim()) {
            setErrorMessage('⚠️ Username is required');
            return;
        }

        if (!password.trim()) {
            setErrorMessage('⚠️ Password is required');
            return;
        }
        const objData = {
            username: username,
            password: password
        }
        dispatch(loginRequest(objData));
    };

    const handleRegistry = () => {
        navigation.replace('Register');
    };

    const handleForgotPassword = () => {
        navigation.replace('ForgotPassword');
    }

    useEffect(() => {
        const loadCredentials = async () => {
            const savedUsername = await SecureStore.getItemAsync("savedUsername");
            const savedPassword = await SecureStore.getItemAsync("savedPassword");

            if (savedUsername && savedPassword) {
              setUsername(savedUsername);
              setPassword(savedPassword);
              setRememberMe(true);
            }
        };

        loadCredentials();
    }, [])

    useEffect(() => {
        if (dataLoginRequest) {
          if (rememberMe) {
                SecureStore.setItemAsync("savedUsername", username);
                SecureStore.setItemAsync("savedPassword", password);
          } else {
                SecureStore.deleteItemAsync("savedUsername");
                SecureStore.deleteItemAsync("savedPassword");
          }

          setUsername('');
          setPassword('');
          setErrorMessage('');
          setIsChecked(false);
          dispatch(loginReset());
          navigation.replace('Dashboard');
        }
      }, [dataLoginRequest]);

    useEffect(() => {
        if (errorLoginRequest) {
          dispatch(
            addAlert({
              id: Date.now(),
              type: "danger",
              title: "❌ Incorrect credentials",
              message: dataErrorLoginRequest,
              timeout: 3000,
            })
          );
          dispatch(loginReset());
        }
    }, [errorLoginRequest]);

    return (
        <>
            <ModalTerms setShowTermsModal={setShowTermsModal} showTermsModal={showTermsModal} />

            <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
                <FontAwesomeIcon icon={faCircleUser} size={100} style={[styles.icon]} color="#007bffa3" />

                <TextInput
                    style={styles.input}
                    placeholder="Username"
                    value={username}
                    onChangeText={setUsername}
                    autoComplete="off"
                    autoCorrect={false}
                    spellCheck={false}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    autoComplete="off"
                    autoCorrect={false}
                    spellCheck={false}
                />

                {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}

                <View style={{ flexDirection: "row", alignItems: "center", width: '100%' }}>
                  <TouchableOpacity onPress={() => setRememberMe(!rememberMe)} style={styles.check}>
                    <Icon name={rememberMe ? 'check-square' : 'square-o'} size={24} color="#007bffa3" />
                  </TouchableOpacity>
                  <Text style={{ marginLeft: 20 }}>Remember me</Text>
                </View>

                <View style={{ flexDirection: "row", alignItems: "center", width: '100%' }}>
                    <TouchableOpacity onPress={() => setIsChecked(!isChecked)} style={styles.check}>
                        <Icon name={isChecked ? 'check-square' : 'square-o'} size={24} color="#007bffa3" />
                    </TouchableOpacity>
                    <Text style={{ marginLeft: 20 }}>Accept </Text>
                    <Text
                        style={{ textDecorationLine: 'underline', fontWeight: 'bold' }}
                        onPress={() => setShowTermsModal(true)}
                    >Terms and Conditions</Text>
                </View>

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Sign in</Text>
                </TouchableOpacity>

                <View style={{flexDirection: "row", marginTop: height * 0.02, alignItems: "center", gap: 8}}>
                    <Text>Don´t have an account?</Text>
                    <TouchableOpacity onPress={handleRegistry}>
                        <Text style={styles.labelText}>Sign up</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={handleForgotPassword} style={{marginTop: height * 0.02, alignItems: "center"}}>
                    <Text style={{textDecorationLine: 'underline', fontWeight: 'bold'}}>Forgot your password?</Text>
                </TouchableOpacity>

                {loading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" />
                    </View>
                )}
            </LinearGradient>
        </>
        );
    };

    const styles = StyleSheet.create({
      container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20
      },
      icon: {
        fontSize: width * 0.3,
        marginBottom: height * 0.02,
      },
      input: {
        width: "100%",
        height: 50,
        borderBottomWidth: 2,
        borderBottomColor: "#007bffa3",
        paddingHorizontal: 10,
        marginBottom: 20,
        backgroundColor: "transparent"
      },
      button: {
        backgroundColor: "#007bff",
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: "center",
        width: "100%",
        marginVertical: 10
      },
      buttonText: { color: 'white', fontSize: 16, fontWeight: 600 },
      labelText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#007bff",
        textAlign: "center",
        textDecorationLine: 'underline'
      },
      check: {
        paddingVertical: 10
      },
    });

export default Login;
