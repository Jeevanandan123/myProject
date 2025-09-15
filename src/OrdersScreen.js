import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

export default function OrdersScreen() {
  const orders = useSelector(state => state.orders.list);

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={o => o.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>Order • {new Date(item.createdAt).toLocaleString()}</Text>
            <Text style={styles.total}>Total: ${item.total.toFixed(2)}</Text>
            <Text style={styles.items}>
              {item.items.map(i => `${i.quantity}x ${i.product.name}`).join(', ')}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 24 }}>No orders yet.</Text>}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  card: { backgroundColor: '#f9f9f9', borderRadius: 12, padding: 12 },
  title: { fontWeight: '700' },
  total: { marginTop: 4 },
  items: { marginTop: 6, color: '#555' },
});



