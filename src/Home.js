// Home.js (updated)
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home({ navigation }) {
  const [enquiries, setEnquiries] = useState([]); // Initially empty array

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadData);
    return unsubscribe;
  }, [navigation]);

  const loadData = async () => {
    try {
      const storedData = await AsyncStorage.getItem("enquiries");
      setEnquiries(storedData ? JSON.parse(storedData) : []);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  return (
    <View style={styles.container}>
      {enquiries.length === 0 ? ( // This condition shows empty message when array is empty
        <Text style={styles.emptyText}>No enquiries yet. Tap + to add.</Text>
      ) : (
       <FlatList
  data={enquiries}
  keyExtractor={(item, index) => index.toString()}
  renderItem={({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("EditScreen", { userData: item })}
    >
      {/* First Row */}
      <View style={styles.row}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>{item.number}</Text>
      </View>
      
      {/* Second Row */}
      <View style={styles.row}>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.hospital}>{item.hospital}</Text>
      </View>
    </TouchableOpacity>
  )}
/>
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("FormScreen")}
      >
        <Text style={styles.addButtonText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  addButton: {
    backgroundColor: "#1e88e5",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  addButtonText: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  emptyText: { textAlign: "center", marginTop: 20, color: "#666", fontSize: 16 },
  card: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginVertical: 6,
    backgroundColor: "#f9f9f9",
  },
  name: { fontSize: 16, fontWeight: "600" },
  email: { fontSize: 14, color: "#666", marginTop: 4 },
  hospital: { fontSize: 14, color: "#888", marginTop: 2 },
});