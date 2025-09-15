import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import clinicReducer from './slices/clinicSlice';
import cartReducer from './slices/cartSlice';
import restaurantsReducer from './slices/restaurantsSlice';
import ordersReducer from './slices/ordersSlice';
import authReducer from './slices/authSlice';

const authPersistConfig = { key: 'auth', storage: AsyncStorage };

export const store = configureStore({
  reducer: {
    clinic: clinicReducer,
    cart: cartReducer,
    restaurants: restaurantsReducer,
    orders: ordersReducer,
    auth: persistReducer(authPersistConfig, authReducer),
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);

export default store;