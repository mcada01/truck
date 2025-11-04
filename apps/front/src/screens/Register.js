import React, { useState, useEffect } from 'react'
import { View, TextInput, StyleSheet, Pressable, Text, TouchableOpacity, ScrollView, Modal } from "react-native"
import { Dropdown } from 'react-native-element-dropdown'
import Icon from 'react-native-vector-icons/FontAwesome'
import { RadioButton, TextInput as PaperTextInput, Button } from "react-native-paper"
import { DatePickerModal } from "react-native-paper-dates"
import { useDispatch, useSelector } from "react-redux"
import { LinearGradient } from 'expo-linear-gradient'
import Svg, { Path } from 'react-native-svg'
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { createUserRequest, createUserReset } from "../redux/slices/userSlice"
import { getRolesRequest } from '../redux/slices/roleSlice'
import { addAlert } from "../redux/slices/alertSlice"
import HeaderWave from '../components/HeaderWave'

const Register = ({navigation}) => {
    const [errorMessage, setErrorMessage] = useState('');
    const [first_name, setFirst_name] = useState("");
    const [last_name, setLast_name] = useState("");
    const [phone_number, setPhone_number] = useState(null);
    const [email_address, setEmail_address] = useState("");
    const [age, setAge] = useState(null);
    const [gender, setGender] = useState("male");
    const [password2, setPassword2] = useState("");
    const [password3, setPassword3] = useState("");
    const [username2, setUsername2] = useState("");
    const [role, setRole] = useState("");
    const [isChecked, setIsChecked] = useState(false);
    const [open, setOpen] = useState(false);
    const [day, setDay] = useState(null);
    const [month, setMonth] = useState(null);
    const [year, setYear] = useState(null);
    const [showTermsModal, setShowTermsModal] = useState(false);

    const dispatch = useDispatch();

    const { dataGetRolesRequest } = useSelector((state) => state.roles);
    const { dataCreateUserRequest, errorLoginRequest, dataErrorCreateUserRequest, errorCreateUserRequest } = useSelector((state) => state.users);

    const AddUser = () => {
        const objData = {
            username: username2,
            password: password2,
            first_name: first_name,
            last_name: last_name,
            phone_number: Number(phone_number),
            email_address: email_address,
            age: Number(age) || null,
            purchase_parking_pass: null,
            gender: gender,
            birthdate: year && month && day ? `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}` : null,
            idRole: Number(role),
        }

        dispatch(createUserRequest(objData));
    }

    useEffect(() => {
        if (dataCreateUserRequest) {
          dispatch(createUserReset());
          dispatch(
              addAlert({
                id: Date.now(),
                type: "success",
                title: "✅ Success",
                message: "User created",
                timeout: 3000,
              })
          );
          navigation.replace('Login');
        }
    }, [dataCreateUserRequest]);

    useEffect(() => {
        if (errorCreateUserRequest) {
          dispatch(
            addAlert({
              id: Date.now(),
              type: "danger",
              title: "❌ Error",
              message: dataErrorCreateUserRequest,
              timeout: 3000,
            })
          );
          dispatch(createUserReset());
        }
    }, [errorCreateUserRequest]);

    useEffect(() => {
        dispatch(getRolesRequest({
          page: 1,
          offset: 20,
          search: "",
        }))
    }, [])

    const validateDate = (date) => {
        const dateObj = new Date(`${date}T00:00:00`);

        return dateObj instanceof Date &&
               !isNaN(dateObj) &&
               dateObj.getDate() === Number(day) &&
               dateObj.getMonth() + 1 === Number(month) &&
               dateObj.getFullYear() === Number(year);
    };

    const handleSave = () => {
        setErrorMessage('');
        if (!first_name?.trim()) {
            setErrorMessage('⚠️ First name is required');
            return;
        }

        if (!last_name?.trim()) {
            setErrorMessage('⚠️ Last name is required');
            return;
        }

        if (!phone_number?.trim()) {
            setErrorMessage('⚠️ Phone number is required');
            return;
        }

        if (!email_address?.trim()) {
            setErrorMessage('⚠️ Email is required');
            return;
        }

        if (!password2?.trim()) {
            setErrorMessage('⚠️ Password is required');
            return;
        }

        if (!password3?.trim()) {
            setErrorMessage('⚠️ Confirm password is required');
            return;
        }

        if (!validatePassword(password2)) {
            setErrorMessage("⚠️ Password must be at least 8 characters long and include at least one letter and one number");
            return;
        }

        if (password2 !== password3) {
            setErrorMessage("⚠️ Passwords do not match");
            return;
        }

        if (!username2?.trim()) {
            setErrorMessage('⚠️ Username is required');
            return;
        }

        if (!role) {
            setErrorMessage('⚠️ Role is required');
            return;
        }

        if (!isChecked) {
            setErrorMessage('⚠️ You should accept terms and conditions');
            return;
        }

        if (day && month && year) {
            const isValid = validateDate(`${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`);

            if (!isValid) {
                setErrorMessage('⚠️ Birthdate is an invalid date');
                return;
            }
        }

        AddUser()
    }

    const onConfirm = (params) => {
        setOpen(false);
        setBirthdate(params.date);
    };

    const handleInputChange = (value, setter, maxLength, type) => {
        if (/^\d*$/.test(value) && value.length <= maxLength) {
          setter(value);

          if (type === "day" && (parseInt(value, 10) < 1 || parseInt(value, 10) > 31)) {
            setErrorMessage("Invalid day (between 1 and 31)");
          } else if (type === "month" && (parseInt(value, 10) < 1 || parseInt(value, 10) > 12)) {
            setErrorMessage("Invalid month (between 1 and 12)");
          } else if (type === "year" && (value.length === 4 && (parseInt(value, 10) < 1900 || parseInt(value, 10) > new Date().getFullYear()))) {
            setErrorMessage("Invalid year");
          } else {
            setErrorMessage("");
          }
        }
    };

    const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    const validatePassword = (password) => {
      const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
      return regex.test(password);
    };


    return (
    <>
        <Modal
          animationType="slide"
          transparent={true}
          visible={showTermsModal}
          onRequestClose={() => setShowTermsModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Terms & Conditions</Text>

              <ScrollView style={styles.modalScroll}>
                <Text style={styles.modalText}>
                  Welcome to our app. By creating an account, you agree to the following Terms & Conditions:
                  {'\n\n'}• You must be at least 18 years old.
                  {'\n'}• You agree to provide accurate and up-to-date information.
                  {'\n'}• You accept our Privacy Policy and data usage terms.
                  {'\n'}• The company is not responsible for any unauthorized access to your account.
                  {'\n\n'}Please read these terms carefully before proceeding.
                </Text>
              </ScrollView>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowTermsModal(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
            <HeaderWave title="Register form" handleOnClick={() => navigation.navigate('Login')} buttonCloseIcon waveColor="#0064ff"/>
            <ScrollView
                  contentContainerStyle={styles.scrollContainer}
                  showsVerticalScrollIndicator={false}
                >
                <View style={styles.formContainer}>
                    {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
                    <TextInput
                        style={styles.field}
                        onChangeText={setFirst_name}
                        value={first_name}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        placeholder="First Name"
                        placeholderTextColor="white"/>
                    <TextInput
                        style={styles.field}
                        onChangeText={setLast_name}
                        value={last_name}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        placeholder="Last Name"
                        placeholderTextColor="white"/>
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
                    <TextInput
                        style={styles.field}
                        onChangeText={(text) => {
                          const numericValue = text.replace(/[^0-9]/g, '');
                          setPhone_number(numericValue);
                        }}
                        value={phone_number}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        textContentType="none"
                        keyboardType="number-pad"
                        placeholder="Phone Number"
                        placeholderTextColor="white"/>
                    <TextInput
                        style={styles.field}
                        onChangeText={(text) => {
                            const numericValue = text.replace(/[^0-9]/g, '');
                            setAge(numericValue);
                          }}
                        value={age}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        textContentType="none"
                        keyboardType="number-pad"
                        placeholder="Age"
                        placeholderTextColor="white"/>
                    <View style={styles.radioGroup}>
                      <Text style={styles.label}>Gender:</Text>
                      <RadioButton.Group onValueChange={setGender} value={gender}>
                        <View style={styles.radioRow}>
                          <View style={styles.radioItem}>
                            <RadioButton value="male" />
                            <Text>Male</Text>
                          </View>
                          <View style={styles.radioItem}>
                            <RadioButton value="female" />
                            <Text>Female</Text>
                          </View>
                        </View>
                      </RadioButton.Group>
                    </View>
                    <TextInput
                        style={styles.field}
                        placeholder="Password"
                        secureTextEntry
                        value={password2}
                        onChangeText={(text) => {
                            setPassword2(text);

                            if (!validatePassword(text)) {
                              setErrorMessage("⚠️ Password must be at least 8 characters long and include at least one letter and one number");
                            } else {
                              setErrorMessage("");
                            }
                        }}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        textContentType="none"
                        placeholderTextColor="white"/>
                    <TextInput
                        style={styles.field}
                        placeholder="Confirm Password"
                        secureTextEntry
                        value={password3}
                        onChangeText={setPassword3}
                        onChangeText={(text) => {
                            setPassword3(text);
                            if (text !== password2) {
                              setErrorMessage("⚠️ Passwords do not match");
                            } else {
                              setErrorMessage("");
                            }
                        }}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        textContentType="none"
                        placeholderTextColor="white"/>
                    <TextInput
                        style={styles.field}
                        onChangeText={setUsername2}
                        value={username2}
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        placeholder="Username"
                        placeholderTextColor="white"/>
                    <Dropdown
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderDropdown}
                        selectedTextStyle={styles.selectedTextDropdown}
                        data={dataGetRolesRequest?.items || []}
                        maxHeight={300}
                        labelField="name"
                        valueField="idRole"
                        placeholder="Select role..."
                        value={role}
                        onChange={(item) => {
                            setRole(item.idRole)
                        }}
                    />
                    <View style={styles.radioGroup}>
                      <Text style={styles.label}>Birthdate:</Text>
                      <TextInput
                              style={[styles.input, styles.day]}
                              value={day}
                              onChangeText={(value) => handleInputChange(value, setDay, 2)}
                              placeholder="DD"
                              keyboardType="numeric"
                              maxLength={2}
                              placeholderTextColor="white"
                      />
                      <TextInput
                              style={[styles.input, styles.month]}
                              value={month}
                              onChangeText={(value) => handleInputChange(value, setMonth, 2)}
                              placeholder="MM"
                              keyboardType="numeric"
                              maxLength={2}
                              placeholderTextColor="white"
                      />
                      <TextInput
                              style={[styles.input, styles.year]}
                              value={year}
                              onChangeText={(value) => handleInputChange(value, setYear, 4)}
                              placeholder="YYYY"
                              keyboardType="numeric"
                              maxLength={4}
                              placeholderTextColor="white"
                      />
                    </View>

                    <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                        <TouchableOpacity onPress={() => setIsChecked(!isChecked)} style={styles.check}>
                            <Icon name={isChecked ? 'check-square' : 'square-o'} size={24} color="#007bffa3" />
                        </TouchableOpacity>
                        <Text style={{ marginLeft: 20 }}>Agree with </Text>
                        <Text
                            style={{ textDecorationLine: 'underline', fontWeight: 'bold' }}
                            onPress={() => setShowTermsModal(true)}
                        >Terms & Conditions</Text>
                    </View>

                    <Pressable
                        style={styles.buttonSave}
                        onPress={handleSave}>
                        <Text style={styles.textButton}>Create account</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </LinearGradient>
    </>
    )
}

const styles = StyleSheet.create({
    container: {flex: 1},
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 50,
    },
    formContainer: {
        width: '80%',
        marginTop: '35%',
    },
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
    radioGroup: { flexDirection: "row", gap: 10, alignItems: "center" },
    radioRow: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 10,
    },
    radioItem: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 20,
    },
    label: { fontSize: 15, fontWeight: "bold" },
    errorText: { color: 'red', marginBottom: 15, fontSize: 16, fontWeight: 'bold', textAlign: 'center', backgroundColor: '#ffffffaa',paddingVertical: 5,borderRadius: 8,width: '100%', },
    check: { width: 'auto', justifyContent: 'center', marginVertical: 20 },
    input: {
        textAlign: "center",
        fontSize: 16,
        color: "white",
        backgroundColor: "#007bffa3",
        borderRadius: 5,
        padding: 10,
        marginHorizontal: 5,
    },
    day: { width: 50 },
    month: { width: 50 },
    year: { width: 70 },
    dropdown: { height: 50, backgroundColor: '#007bffa3', marginBottom: 10 },
    placeholderDropdown: { color: "white", paddingHorizontal: 10 },
    selectedTextDropdown: {  color: "white", paddingHorizontal: 10, textAlign: "center" },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        width: '90%',
        maxHeight: '80%',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    modalScroll: {
        marginBottom: 20,
    },
    modalText: {
        fontSize: 15,
        lineHeight: 22,
        color: '#333',
    },
    closeButton: {
        backgroundColor: '#0064ff',
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    closeButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default Register