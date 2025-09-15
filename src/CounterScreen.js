// screens/CounterScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet,FlatList } from 'react-native';

import { useDispatch, useSelector } from 'react-redux';
export default function CounterScreen() {
  const [count, setCount] = useState(0);

   const { clinics, loading, error } = useSelector((state) => state.clinic);
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Counter App</Text>
      </View>

      {/* <View style={styles.center}>
        <Text style={styles.counterText}>{count}</Text>

        <View style={styles.btnRow}>
          <TouchableOpacity
            style={[styles.btn, { marginRight: 8 }]}
            onPress={() => setCount((c) => c + 1)}
          >
            <Text style={styles.btnText}>Increment</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { marginLeft: 8 }]}
            onPress={() => setCount((c) => c - 1)}
          >
            <Text style={styles.btnText}>Decrement</Text>
          </TouchableOpacity>
        </View>
      </View> */}
  {clinics.length > 0 && (
                    <View style={{ marginTop: 20 }}>
                        <Text style={styles.label}>Clinics List</Text>
                        <FlatList
                            data={clinics}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item }) => (
                                <View style={styles.clinicItem}>
                                    <Text style={styles.clinicText}>{item.clinicCode}</Text>
                                </View>
                            )}
                        />
                    </View>
                )}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
     flex: 1,
      backgroundColor: '#fff'
     },
  header: {
     paddingTop: 18,
     paddingBottom: 10, 
     alignItems: 'center' 
    },
  headerText: {
     fontSize: 18, 
    fontWeight: '600'
 },
  center: { 
    flex: 1,
     alignItems: 'center',
      justifyContent: 'center'
     },
  counterText: {
     fontSize: 48, 
     fontWeight: '700'
     },
  btnRow: {
     flexDirection: 'row',
      marginTop: 100
     },
  btn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#1e88e5',
  },
  btnText: { 
    color: '#fff',
     fontWeight: '600' 
    },
  footer: {
    padding: 12,
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ddd',
  },
  footerText: { 
    color: '#666'

   },
    clinicItem: {
        padding: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ccc',
    },
});
