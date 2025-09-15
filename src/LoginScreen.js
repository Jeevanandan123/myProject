import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert,
     KeyboardAvoidingView,
     Platform,
     

 } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { FlatList } from 'react-native/types_generated/index';

export default function FormScreen({ route, navigation }) {
  const { editData } = route.params || {};
  // Add at top of FormScreen
const requiredFields = ["name", "email", "hospital", "mobile", "pincode"];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    hospital: '',
    mobile: '',
    whatsapp: '',
    pincode: '',
    district: '',
    state: '',
    interests: '',
    salesPerson: '',
    status: '',
    remarks: '',
    requirements: '',
  });

  const [userData, setUserData] = useState([]);
  const [editable, setEditable] = useState(true);

  useEffect(() => {
    if (editData) {
      setFormData(editData);
      setEditable(false); // disable initially for edit mode
    }
  }, [editData]);

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  // 🔑 Validation function
  const validateForm = () => {
    const { name, email, hospital, mobile, pincode, whatsapp } = formData;

    if (!name.trim()) {
      Alert.alert("Validation Error", "Name is required");
      return false;
    }
    if (!email.trim()) {
      Alert.alert("Validation Error", "Email is required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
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
    if (!validateForm()) return; // stop if validation fails

    try {
      const storedData = await AsyncStorage.getItem('enquiries');
      let enquiries = storedData ? JSON.parse(storedData) : [];

      if (editData) {
        // update mode
        enquiries = enquiries.map(item =>
          item.email === editData.email ? formData : item
        );
      } else {
        // add mode
        enquiries.push(formData);
      }

      await AsyncStorage.setItem('enquiries', JSON.stringify(enquiries));
      navigation.navigate('EditScreen', { userData: formData });
    } catch (e) {
      console.log(e);
    }
  };

  return (


     <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'height' : null}
        style={{ flex: 1 }}>
        <View style={{ flex: 1, backgroundColor: "white" }}>
          <Text style={{ fontSize: 20, fontWeight: '700', textAlign: 'center', marginVertical: 20 }}>
            {
                "All User Details"
            }
          </Text>
        



            <ScrollView style={styles.container}>
      
      {Object.keys(formData).map((key) => (
  <View key={key} style={{ marginVertical: 8 }}>
    <Text style={styles.label}>
      {key} 
      {requiredFields.includes(key) && <Text style={{ color: "red" }}> *</Text>}
    </Text>
    <TextInput
      style={styles.input}
      value={formData[key]}
      editable={editable}
      onChangeText={(text) => handleChange(key, text)}
      keyboardType={
        key === "mobile" || key === "whatsapp" || key === "pincode"
          ? "numeric"
          : "default"
      }
    />
  </View>
))}


      {editable ? (
        <TouchableOpacity style={styles.button} onPress={saveData}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={[styles.button, { backgroundColor: 'orange' }]} onPress={() => setEditable(true)}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
      )}
    </ScrollView> 
        </View>
       
      </KeyboardAvoidingView>
  
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, },
  label: { fontSize: 14, marginBottom: 4, fontWeight: '600' },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 6,
    padding: 10, fontSize: 16
  },
  button: {
    backgroundColor: '#1e88e5', padding: 14,
    borderRadius: 8, alignItems: 'center', marginTop: 20,
    marginBottom: 100
  },
  buttonText: { color: '#fff', fontWeight: '600' }
});
