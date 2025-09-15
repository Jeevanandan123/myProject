import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {},
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items[product.id];
      state.items[product.id] = {
        product,
        quantity: existing ? existing.quantity + 1 : 1,
      };
    },
    removeFromCart: (state, action) => {
      delete state.items[action.payload];
    },
    incrementQuantity: (state, action) => {
      const id = action.payload;
      if (state.items[id]) state.items[id].quantity += 1;
    },
    decrementQuantity: (state, action) => {
      const id = action.payload;
      if (!state.items[id]) return;
      state.items[id].quantity -= 1;
      if (state.items[id].quantity <= 0) delete state.items[id];
    },
    clearCart: state => {
      state.items = {};
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;



