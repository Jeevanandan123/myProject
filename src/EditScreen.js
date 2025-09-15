// EditScreen.js (improved)
import React, { useState, useLayoutEffect, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function EditScreen({ route, navigation }) {
  const { userData } = route.params || {};

  const fieldLabels = {
    name: "Name",
    email: "Email",
    hospital: "Hospital/Company",
    mobile: "Mobile",
    whatsapp: "Whatsapp",
    otherContact: "Other Contact No",
    pincode: "Pincode",
    district: "District",
    state: "State",
    interests: "Interests",
    salesPerson: "Sales Person",
    status: "Status",
    remarks: "Remarks",
    requirements: "Requirements",
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    hospital: "",
    mobile: "",
    whatsapp: "",
    otherContact: "",
    pincode: "",
    district: "",
    state: "",
    interests: "",
    salesPerson: "",
    status: "",
    remarks: "",
    requirements: "",
  });

  const [editable, setEditable] = useState(false);

  useEffect(() => {
    if (userData) {
      setFormData(prev => ({ ...prev, ...userData }));
    }
  }, [userData]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => setEditable(!editable)} style={{ marginRight: 15 }}>
          <Text style={{ color: "blue", fontSize: 16 }}>
            {editable ? "Cancel" : "Edit"}
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, editable]);

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  const validateForm = () => {
    const { name, mobile, pincode, whatsapp } = formData;

    if (!name.trim()) {
      Alert.alert("Validation Error", "Name is required");
      return false;
    }
    if (!mobile.trim()) {
      Alert.alert("Validation Error", "Mobile number is required");
      return false;
    }
    if (!/^\d{10}$/.test(mobile)) {
      Alert.alert("Validation Error", "Mobile number must be 10 digits");
      return false;
    }
    if (whatsapp && !/^\d{10}$/.test(whatsapp)) {
      Alert.alert("Validation Error", "WhatsApp number must be 10 digits");
      return false;
    }
    if (!pincode.trim()) {
      Alert.alert("Validation Error", "Pincode is required");
      return false;
    }
    if (!/^\d{6}$/.test(pincode)) {
      Alert.alert("Validation Error", "Pincode must be 6 digits");
      return false;
    }

    return true;
  };

  const saveData = async () => {
    if (!validateForm()) return;

    try {
      const storedData = await AsyncStorage.getItem("enquiries");
      let enquiries = storedData ? JSON.parse(storedData) : [];

      enquiries = enquiries.map(item =>
        item.email === userData.email ? formData : item
      );

      await AsyncStorage.setItem("enquiries", JSON.stringify(enquiries));
      Alert.alert("Success", "Details updated successfully!");
      setEditable(false);
      navigation.goBack();
    } catch (e) {
      console.log(e);
      Alert.alert("Error", "Failed to update data");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container}>
        {Object.keys(formData).map((key) => (
          <View key={key} style={styles.inputContainer}>
            <Text style={styles.label}>{fieldLabels[key]}</Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: editable ? "#fff" : "#f2f2f2" }
              ]}
              value={formData[key]}
              editable={editable}
              onChangeText={(text) => handleChange(key, text)}
              keyboardType={
                key === "mobile" || key === "whatsapp" || key === "otherContact" || key === "pincode"
                  ? "phone-pad"
                  : key === "email"
                  ? "email-address"
                  : "default"
              }
            />
          </View>
        ))}

        {editable && (
          <TouchableOpacity style={styles.button} onPress={saveData}>
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  inputContainer: { marginVertical: 8 },
  label: { fontSize: 14, marginBottom: 4, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#1e88e5",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 100,
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});