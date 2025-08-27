// screens/DetailsScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
    const { post } = route.params || {};

    if (!post) {
        return (
            <View style={styles.center}>
                <Text>No post data</Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{post.title}</Text>
            </View>

            <View style={styles.bodyContainer}>
                <Text style={styles.bodyText}>{post.body}</Text>
                <Text style={styles.meta}>Post ID: {post.id}</Text>
                <Text style={styles.meta}>User ID: {post.userId}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#fff',

        flexGrow: 1
    },
    header: {
        marginBottom: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#eee',
        paddingBottom: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: '700'
    },
    bodyContainer: { marginTop: 10 },
    bodyText: {
        fontSize: 16,
        lineHeight: 22
    },
    meta: {
        marginTop: 12,
        color: '#666'
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
});
