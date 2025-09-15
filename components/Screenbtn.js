import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

export default function Screenbtn({ title, onPress }) {
    return (
        <Pressable style={styles.Screenbtn} onPress={onPress}>
            <Text style={styles.ScreenbtnText}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    Screenbtn: {
        backgroundColor: "#b8967e",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 15,
    },
    ScreenbtnText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold"
    },
});
