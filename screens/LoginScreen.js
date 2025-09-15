import React, { useState } from "react";
import { SafeAreaView, View, Text, TextInput, Alert, StyleSheet } from "react-native";
import Screenbtn from "../components/Screenbtn";

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [emailError, setEmailError] = useState("");


    return (
        <SafeAreaView style={styles.flexContainer}>
            <View style={styles.Headerpart}>
                <Text style={styles.hText}>Login</Text>
            </View>

            <View style={styles.content}>
                <TextInput
                    placeholder="Email"
                    value={email}
                    onChangeText={(text) => {
                        setEmail(text);
                        if (text && !text.includes("@")) {
                            setEmailError("Enter the correct email address");
                        } else {
                            setEmailError("");
                        }
                    }}

                    style={styles.input}
                />

                {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}


                <TextInput
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.input}
                />

                <Screenbtn
                    title="Login"
                    onPress={() => {
                        if (!email.includes("@")) {
                            Alert.alert("Error", "Please enter a valid email address");
                            return;
                        }
                        Alert.alert("Login Info", `Email: ${email}\nPassword: ${password}`);
                    }}

                />
                <Screenbtn title="Posts Lists" onPress={() => navigation.navigate("Posts")} />
                <Screenbtn title="Counter App" onPress={() => navigation.navigate("Counter")} />
            </View>

            <View style={styles.footerBar}>
                <Text style={styles.fText}>End of App</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    flexContainer: {
        flex: 1,
        backgroundColor: "#fff"
    },
    content: {
        flex: 1,
        padding: 20,
        justifyContent: "center"
    },
    inputError: {
        borderColor: "red",
    },
    errorText: {
        color: "red",
        marginBottom: 10,
    },

    input: {
        borderWidth: 1,
        borderColor: "#aaa",
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    Headerpart: {
        paddingVertical: 20,
        backgroundColor: "#b8967e",
        alignItems: "center"
    },
    hText: {
        fontSize: 20,
        color: "#fff",
        fontWeight: "bold"
    },
    footerBar: {
        paddingVertical: 20,
        backgroundColor: "#eee",
        alignItems: "center"
    },
    fText: {
        fontSize: 14,
        color: "#555"
    },
});
