import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

export default function RestaurantListScreen({ navigation }) {
  const restaurants = useSelector(state => state.restaurants.restaurants);

  return (
    <View style={styles.container}>
      <FlatList
        data={restaurants}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Restaurant', { id: item.id })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.subtitle}>{item.categories.join(' • ')}</Text>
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
  card: { backgroundColor: '#f9f9f9', borderRadius: 12, overflow: 'hidden' },
  image: { width: '100%', height: 160 },
  info: { padding: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  subtitle: { marginTop: 4, color: '#666' },
});



