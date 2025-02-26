import React, { useState, useEffect } from 'react'
import { View, TextInput, StyleSheet, Pressable, Text, TouchableOpacity } from "react-native"
import Icon from 'react-native-vector-icons/FontAwesome'
import { RadioButton, TextInput as PaperTextInput, Button } from "react-native-paper"
import { DatePickerModal } from "react-native-paper-dates"
import { useDispatch, useSelector } from "react-redux"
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
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [birthdate, setBirthdate] = useState(null);
    const [isChecked, setIsChecked] = useState(false);
    const [open, setOpen] = useState(false);

    const dispatch = useDispatch();

    const { dataCreateUserRequest, errorLoginRequest, dataErrorCreateUserRequest, errorCreateUserRequest } = useSelector((state) => state.users);

    const AddUser = () => {
        const objData = {
            username: username,
            password: password,
            first_name: first_name,
            last_name: last_name,
            phone_number: Number(phone_number),
            email_address: email_address,
            age: Number(age) || null,
            purchase_parking_pass: null,
            gender: gender,
            password: password,
            birthdate: new Date(birthdate) || null,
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

    const handleSave = () => {
        setErrorMessage('');
        if (!first_name.trim()) {
            setErrorMessage('⚠️ First name is required');
            return;
        }

        if (!last_name.trim()) {
            setErrorMessage('⚠️ Last name is required');
            return;
        }

        if (!phone_number.trim()) {
            setErrorMessage('⚠️ Phone number is required');
            return;
        }

        if (!email_address.trim()) {
            setErrorMessage('⚠️ Email is required');
            return;
        }

        if (!password.trim()) {
            setErrorMessage('⚠️ Password is required');
            return;
        }

        if (!username.trim()) {
            setErrorMessage('⚠️ Username is required');
            return;
        }

        if (!isChecked) {
            setErrorMessage('⚠️ You should accept terms and conditions');
            return;
        }

        AddUser()
    }

    const onConfirm = (params) => {
        setOpen(false);
        setBirthdate(params.date);
    };

    return (
        <View style={styles.container}>
            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
            <TextInput
                style={styles.field}
                onChangeText={setFirst_name}
                value={first_name}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}
                placeholder="First Name"/>
            <TextInput
                style={styles.field}
                onChangeText={setLast_name}
                value={last_name}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}
                placeholder="Last Name"/>
            <TextInput
                style={styles.field}
                keyboardType="email-address"
                onChangeText={setEmail_address}
                value={email_address}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}
                placeholder="E-Mail"/>
            <TextInput
                style={styles.field}
                onChangeText={setPhone_number}
                value={phone_number}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}
                placeholder="Phone Number"/>
            <TextInput
                style={styles.field}
                onChangeText={setAge}
                value={age}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}
                textContentType="none"
                keyboardType="number-pad"
                placeholder="Age"/>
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
                value={password}
                onChangeText={setPassword}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}
                textContentType="none"/>
            <TextInput
                style={styles.field}
                onChangeText={setUsername}
                value={username}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}
                placeholder="Username"/>
            <TextInput
                style={styles.field}
                onChangeText={setBirthdate}
                value={birthdate}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}
                placeholder="Birthdate"/>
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
    )
}
const styles = StyleSheet.create({
    container: {
        margin: 30,
    },
    field: {
        marginBottom: 10,
        padding: 10,
        fontSize: 15,
        alignItems: 'center',
        textAlign: 'center',
        color: "white",
        backgroundColor: "#007bffa3",
        borderRadius: 5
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
    radioGroup: { flexDirection: "row", gap: 20, alignItems: "center" },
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
});

export default Register