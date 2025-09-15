import React from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";

export default function DetailsScreen({ route }) {
    const { post } = route.params;

    return (
        <SafeAreaView style={styles.flexContainer}>
            <View style={styles.Headerpart}>
                <Text style={styles.hText}>Post Details</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.postTitle}>{post.title}</Text>
                <Text style={{ marginTop: 10 }}>{post.body}</Text>
            </View>

            <View style={styles.footerBar}>
                <Text style={styles.fText}>End of Post</Text>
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
    postTitle: {
        fontSize: 16,
        fontWeight: "bold"
    },
});
