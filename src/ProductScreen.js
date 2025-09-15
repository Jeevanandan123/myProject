import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from './store/slices/cartSlice';

export default function ProductScreen({ route }) {
  const { product } = route.params;
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      <TouchableOpacity style={styles.button} onPress={() => dispatch(addToCart(product))}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  image: { width: '100%', height: 240, borderRadius: 12 },
  title: { fontSize: 22, fontWeight: '800', marginTop: 12 },
  price: { fontSize: 18, marginTop: 6 },
  button: { backgroundColor: '#ff7a00', padding: 14, borderRadius: 10, marginTop: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
});



