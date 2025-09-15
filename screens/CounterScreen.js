import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";
import Screenbtn from "../components/Screenbtn";

export default function CounterScreen() {
    const [count, setCount] = useState(0);

    return (
        <SafeAreaView style={styles.flexContainer}>
            <View style={styles.Headerpart}>
                <Text style={styles.hText}>Counter</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.cText}>{count}</Text>
                <View style={styles.buttonRow}>
                    <Screenbtn title="+" onPress={() => setCount(count + 1)} />
                    <Screenbtn title="-" onPress={() => setCount(count - 1)} />
                </View>
            </View>

            <View style={styles.footerBar}>
                <Text style={styles.fText}>End of Counter</Text>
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
    cText: {
        fontSize: 40,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-around"
    },
});
