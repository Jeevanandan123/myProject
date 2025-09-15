import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

export default function SplashScreen({ navigation }) {
  const token = useSelector(state => state.auth.token);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (token) navigation.replace('Main');
      else navigation.replace('Auth');
    }, 600);
    return () => clearTimeout(timeout);
  }, [token, navigation]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#ff7a00" />
      <Text style={{ marginTop: 12 }}>Loading…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});



