import { createSlice, nanoid } from '@reduxjs/toolkit';

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { list: [] },
  reducers: {
    placeOrder: {
      reducer: (state, action) => {
        state.list.unshift(action.payload);
      },
      prepare: ({ items, total }) => ({
        payload: {
          id: nanoid(),
          createdAt: new Date().toISOString(),
          items,
          total,
          status: 'placed',
        },
      }),
    },
  },
});

export const { placeOrder } = ordersSlice.actions;
export default ordersSlice.reducer;



