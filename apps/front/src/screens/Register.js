import React, { useState, useEffect } from 'react'
import { View, TextInput, StyleSheet, Pressable, Text } from "react-native"
import { RadioButton } from "react-native-paper"
import { useDispatch, useSelector } from "react-redux"
import { createUserRequest, createUserReset } from "../redux/slices/userSlice.ts"

const Register = ({navigation}) => {
    const [errorMessage, setErrorMessage] = useState('');
    const [first_name, setFirst_name] = useState("");
    const [last_name, setLast_name] = useState("");
    const [phone_number, setPhone_number] = useState("");
    const [email_address, setEmail_address] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("male");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [birthdate, setBirthdate] = useState("");

    const dispatch = useDispatch();

    const { dataCreateUserRequest, errorLoginRequest, dataErrorCreateUserRequest, errorCreateUserRequest } = useSelector((state) => state.users);

    async function AddUser() {
        const objData = {
            username: username,
            password: password
        }
        dispatch(createUserRequest(objData));
    }

    useEffect(() => {
        if (dataCreateUserRequest) {
          dispatch(createUserReset());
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

        AddUser()
    }

    return (
        <View style={styles.container}>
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
                placeholder="Age"/>
            <View style={styles.radioGroup}>
                <Text style={styles.label}>Gender:</Text>
                <RadioButton.Item
                  label="Male"
                  value="male"
                  status={gender === "male" ? "checked" : "unchecked"}
                  onPress={() => setGender("male")}
                />

                <RadioButton.Item
                  label="Female"
                  value="female"
                  status={gender === "female" ? "checked" : "unchecked"}
                  onPress={() => setGender("female")}
                />
            </View>
            <TextInput
                style={styles.field}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                autoComplete="off"
                autoCorrect={false}
                spellCheck={false}/>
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
        margin: 30
    },
    field: {
        marginBottom: 10,
        padding: 10,
        fontSize: 15,
        color: "#000000",
        backgroundColor: "#e0e0e0",
        borderRadius: 5
    },
    buttonSave: {
        marginVertical: 30,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 4,
        elevation: 3,
        backgroundColor: '#1ecfea',
    },
    textButton: {
        fontSize: 16,
        lineHeight: 21,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: 'white',
    },
    radioGroup: { flexDirection: "row", gap: 10 },
    label: { fontSize: 15, fontWeight: "bold" },
});

export default Register