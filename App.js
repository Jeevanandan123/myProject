// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LoginScreen from './src/LoginScreen';
import PostListScreen from './src/PostListScreen';
import DetailsScreen from './src/DetailsScreen';
import CounterScreen from './src/CounterScreen';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import store, { persistor } from './src/store';
import EditScreen from './src/EditScreen';
import FormScreen from './src/FormScreen';
import Home from './src/Home';
import SplashScreen from './src/SplashScreen';
import LoginScreenNew from './src/LoginScreenNew';
import SignupScreen from './src/SignupScreen';
import RestaurantListScreen from './src/RestaurantListScreen';
import RestaurantScreen from './src/RestaurantScreen';
import ProductScreen from './src/ProductScreen';
import CartScreen from './src/CartScreen';
import OrdersScreen from './src/OrdersScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BrowseStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Restaurants" component={RestaurantListScreen} />
      <Stack.Screen name="Restaurant" component={RestaurantScreen} />
      <Stack.Screen name="Product" component={ProductScreen} />
    </Stack.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreenNew} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (  
    <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="Main" component={MainTabs} />
        </Stack.Navigator>
      </NavigationContainer>
    </PersistGate>
    </Provider>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Browse" component={BrowseStack} options={{ headerShown: false }} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
    </Tab.Navigator>
  );
}
