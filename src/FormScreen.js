// FormScreen.js (improved with proper labels)
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    hospital: '',
    mobile: '',
    whatsapp: '',
    otherContact: '',
    pincode: '',
    district: '',
    state: '',
    interests: '',
    salesPerson: '',
    status: '',
    remarks: '',
    requirements: '',
  });

  const requiredFields = ["name", "hospital", "mobile", "pincode"];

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

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  const validateForm = () => {
    const { name, email, hospital, mobile, pincode, whatsapp } = formData;

    if (!name.trim()) {
      Alert.alert("Validation Error", "Name is required");
      return false;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert("Validation Error", "Invalid email format");
      return false;
    }
    if (!hospital.trim()) {
      Alert.alert("Validation Error", "Hospital/Company is required");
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
      const storedData = await AsyncStorage.getItem('enquiries');
      let enquiries = storedData ? JSON.parse(storedData) : [];
      
      // Check if email already exists
      if (formData.email && enquiries.some(item => item.email === formData.email)) {
        Alert.alert("Error", "This email already exists");
        return;
      }
      
      enquiries.push(formData);
      await AsyncStorage.setItem('enquiries', JSON.stringify(enquiries));
      Alert.alert("Success", "Enquiry added successfully!");
      navigation.goBack();
    } catch (e) {
      console.log(e);
      Alert.alert("Error", "Failed to save data");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container}>
        <Text style={styles.header}>Add New Enquiry</Text>
        
        {Object.keys(formData).map((key) => (
          <View key={key} style={styles.inputContainer}>
            <Text style={styles.label}>
              {fieldLabels[key]} 
              {requiredFields.includes(key) && <Text style={{ color: "red" }}> *</Text>}
            </Text>
            <TextInput
              style={styles.input}
              value={formData[key]}
              onChangeText={(text) => handleChange(key, text)}
              placeholder={`Enter ${fieldLabels[key]}`}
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

        <TouchableOpacity style={styles.button} onPress={saveData}>
          <Text style={styles.buttonText}>Save Enquiry</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: { fontSize: 20, fontWeight: '700', textAlign: 'center', marginVertical: 20 },
  inputContainer: { marginVertical: 8 },
  label: { fontSize: 14, marginBottom: 4, fontWeight: '600' },
  input: {
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 6,
    padding: 12, 
    fontSize: 16,
    backgroundColor: '#fff'
  },
  button: {
    backgroundColor: '#1e88e5', 
    padding: 16,
    borderRadius: 8, 
    alignItems: 'center', 
    marginTop: 20,
    marginBottom: 40
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 }
});