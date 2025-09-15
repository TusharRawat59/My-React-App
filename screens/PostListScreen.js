import React, { useState, useEffect } from "react";
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

export default function PostListScreen({ navigation }) {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data) => setPosts(data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <SafeAreaView style={styles.flexContainer}>
            <View style={styles.Headerpart}>
                <Text style={styles.hText}>Posts</Text>
            </View>

            <View style={styles.content}>
                <FlatList
                    data={posts}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate("Details", { post: item })}
                            style={styles.postCard}
                        >
                            <Text style={styles.postTitle}>{item.title}</Text>
                            <Text numberOfLines={2}>{item.body}</Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            <View style={styles.footerBar}>
                <Text style={styles.fText}>End of List</Text>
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
        padding: 20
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
    postCard: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd"
    },
    postTitle: {
        fontSize: 16,
        fontWeight: "bold"
    },
});
