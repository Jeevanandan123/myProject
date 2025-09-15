import React, { useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

export default function RestaurantScreen({ route, navigation }) {
  const { id } = route.params;
  const restaurants = useSelector(state => state.restaurants.restaurants);
  const restaurant = useMemo(() => restaurants.find(r => r.id === id), [id, restaurants]);

  if (!restaurant) return <View style={styles.container}><Text>Restaurant not found</Text></View>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: restaurant.image }} style={styles.headerImage} />
      <Text style={styles.title}>{restaurant.name}</Text>
      <FlatList
        data={restaurant.menu}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Product', { product: item })}
          >
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  headerImage: { width: '100%', height: 180, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '800', marginBottom: 8 },
  item: { flexDirection: 'row', backgroundColor: '#f9f9f9', borderRadius: 12, overflow: 'hidden' },
  itemImage: { width: 80, height: 80, marginRight: 12 },
  itemTitle: { fontSize: 16, fontWeight: '600' },
  itemPrice: { marginTop: 4, color: '#333' },
});



