import React, { useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { decrementQuantity, incrementQuantity, clearCart } from './store/slices/cartSlice';
import { placeOrder } from './store/slices/ordersSlice';

export default function CartScreen() {
  const items = useSelector(state => state.cart.items);
  const list = Object.values(items);
  const dispatch = useDispatch();

  const total = useMemo(
    () => list.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [list]
  );

  const onCheckout = () => {
    dispatch(placeOrder({ items: list, total }));
    dispatch(clearCart());
  };

  return (
    <View style={styles.container}>
      {list.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 24 }}>Your cart is empty.</Text>
      ) : (
        <>
          <FlatList
            data={list}
            keyExtractor={i => i.product.id}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <Text style={styles.name}>{item.product.name}</Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity onPress={() => dispatch(decrementQuantity(item.product.id))} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
                  <Text style={styles.qty}>{item.quantity}</Text>
                  <TouchableOpacity onPress={() => dispatch(incrementQuantity(item.product.id))} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
                </View>
                <Text style={styles.price}>${(item.product.price * item.quantity).toFixed(2)}</Text>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          />
          <View style={styles.footer}>
            <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
            <TouchableOpacity style={styles.checkoutBtn} onPress={onCheckout}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>Place Order</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9f9f9', borderRadius: 10, padding: 12 },
  name: { flex: 1, fontWeight: '600' },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: '#ccc', alignItems: 'center', justifyContent: 'center' },
  qty: { marginHorizontal: 8, width: 24, textAlign: 'center' },
  price: { width: 80, textAlign: 'right' },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  total: { fontSize: 16, fontWeight: '800' },
  checkoutBtn: { backgroundColor: '#ff7a00', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10 },
});



