import React, { useState, useEffect } from 'react'
import { View, TextInput, StyleSheet, Pressable, Text, TouchableOpacity } from "react-native"
import Icon from 'react-native-vector-icons/FontAwesome'
import { RadioButton, TextInput as PaperTextInput, Button } from "react-native-paper"
import { DatePickerModal } from "react-native-paper-dates"
import { useDispatch, useSelector } from "react-redux"
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg'
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { createUserRequest, createUserReset } from "../redux/slices/userSlice.ts"
import { addAlert } from "../redux/slices/alertSlice.ts"

const Register = ({navigation}) => {
    const [errorMessage, setErrorMessage] = useState('');
    const [first_name, setFirst_name] = useState("");
    const [last_name, setLast_name] = useState("");
    const [phone_number, setPhone_number] = useState(null);
    const [email_address, setEmail_address] = useState("");
    const [age, setAge] = useState(null);
    const [gender, setGender] = useState("male");
    const [password2, setPassword2] = useState("");
    const [username2, setUsername2] = useState("");
    const [isChecked, setIsChecked] = useState(false);
    const [open, setOpen] = useState(false);
    const [day, setDay] = useState(null);
    const [month, setMonth] = useState(null);
    const [year, setYear] = useState(null);

    const dispatch = useDispatch();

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
            password: password,
            birthdate: year && month && day ? `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}` : null,
            idRole: 1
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
                title: "Success",
                message: "✅ User created",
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
              title: "❌ Incorrect credentials",
              message: dataErrorCreateUserRequest,
              timeout: 3000,
            })
          );
          dispatch(createUserReset());
        }
    }, [errorCreateUserRequest]);

    const validateDate = (date) => {
        const dateObj = new Date(date);
        console.log('obj dia: ', dateObj.getDate())
        console.log('obj mes: ', dateObj.getMonth())
        console.log('obj año: ', dateObj.getFullYear())
        return dateObj instanceof Date &&
             !isNaN(dateObj) &&
             dateObj.getDate() === Number(day) - 1 &&
             dateObj.getMonth() === Number(month) - 1 &&
             dateObj.getFullYear() === Number(year);
    }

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

        if (!username2?.trim()) {
            setErrorMessage('⚠️ Username is required');
            return;
        }

        if (!isChecked) {
            setErrorMessage('⚠️ You should accept terms and conditions');
            return;
        }

        if (day && month && year) {
            console.log('day:', day)
            console.log('month:', month)
            console.log('year:', year)
            const isValid = validateDate(`${year}-${Number(month.padStart(2, "0") - 1)}-${day.padStart(2, "0")}`)
            if (!isValid) {
                setErrorMessage('⚠️ Birthdate is an invalid date');
                return;
            }
        }

//        AddUser()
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

    return (
        <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
            <View style={styles.curveContainer}>
                    <Svg height="100" width="100%" viewBox="0 0 1440 320" style={styles.curve}>
                        <Path
                            fill="#0064ff"
                            d="M0,256L60,266.7C120,277,240,299,360,272C480,245,600,171,720,149.3C840,128,960,160,1080,192C1200,224,1320,256,1380,272L1440,288L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
                        />
                    </Svg>

                    <View style={styles.header}>
                        <Text style={styles.headerText}>Register form</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <FontAwesomeIcon icon={faCircleXmark} size={24} color="white" />
                        </TouchableOpacity>
                    </View>
            </View>
            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
            <View style={{marginHorizontal: 20, width: '80%'}}>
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
                    onChangeText={setPassword2}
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
                <TouchableOpacity onPress={() => setIsChecked(!isChecked)} style={styles.check}>
                    <View style={{ flexDirection: "row", justifyContent: "center" }}>
                        <Icon name={isChecked ? 'check-square' : 'square-o'} size={24} color="#007bffa3" />
                        <Text style={{ marginLeft: 20 }}>Agree with Terms & Conditions</Text>
                    </View>
                </TouchableOpacity>
                <Pressable
                    style={styles.buttonSave}
                    onPress={handleSave}>
                    <Text style={styles.textButton}>Create account</Text>
                </Pressable>
            </View>
        </LinearGradient>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1, justifyContent: 'flex-end', alignItems: 'center'
    },
    curveContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
    },
    curve: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
    },
    header: {
        width: '100%',
        flexDirection: "row",
        paddingHorizontal: 20,
        justifyContent: "space-between",
        position: "absolute",
        top: 25,
        right: 0,
        zIndex: 2000,
    },
    headerText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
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
    errorText: { color: 'red', marginBottom: 10, fontSize: 16, fontWeight: 'bold' },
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
});

export default Register