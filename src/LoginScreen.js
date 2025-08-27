// screens/LoginScreen.js
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    Alert,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function onLogin() {
        if (!email.trim() || !password.trim()) {
            Alert.alert("Validation Error", "Please enter both email and password.");
            return;
        }

        // if not empty → proceed
        Alert.alert(
            "Login Details",
            "Email: " + email + "\nPassword: " + password
        );

    }


    return (
        <KeyboardAvoidingView
            style={styles.container}
            // behavior={Platform.select({ ios: 'padding', android: undefined })}
        >
            <View style={styles.header}>
                <Text style={styles.title}>React Native Practical</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder="you@example.com"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Text style={[styles.label, { marginTop: 12 }]}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="password"
                    //   secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.button} onPress={onLogin}>
                        <Text style={styles.buttonText}>Login</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.ghostButton]}
                        onPress={() => navigation.navigate('Posts')}
                    >
                        <Text style={[styles.buttonText, styles.ghostText]}>Go to Posts</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.counterLink}
                    onPress={() => navigation.navigate('Counter')}
                >
                    <Text style={styles.counterLinkText}>Open Counter Screen</Text>
                </TouchableOpacity>
            </View>


        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    header: {
        paddingTop: 40,
        paddingBottom: 16,
        alignItems: 'center',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ddd',
    },
    title: {
        fontSize: 20,
        fontWeight: '600'
    },
    content: {
        flex: 1,
        padding: 16,
        justifyContent: 'center'
    },
    label: {
        fontSize: 14,
        marginBottom: 6
    },
    input: {
        borderWidth: 1,
        borderColor: '#bbb',
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
    },
    buttonRow: {
        flexDirection: 'row',
        marginTop: 20,
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: '#1e88e5',
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 4,
    },
    ghostButton: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#1e88e5'
    },
    buttonText: {
        color: '#fff',

        fontWeight: '600'
    },
    ghostText: {
        color: '#1e88e5'

    },
    counterLink: {
        marginTop: 16,
        alignItems: 'center'
    },
    counterLinkText: {
        color: '#333',
        textDecorationLine: 'underline'
    },
    footer: {
        padding: 12,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#ddd',
        alignItems: 'center',
    }

});
