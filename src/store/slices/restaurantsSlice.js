import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  restaurants: [
    {
      id: 'r1',
      name: 'Burger Bistro',
      image: 'https://picsum.photos/seed/burger/400',
      categories: ['Burgers', 'Fast Food'],
      menu: [
        { id: 'p1', name: 'Classic Burger', price: 8.5, image: 'https://picsum.photos/seed/b1/300' },
        { id: 'p2', name: 'Cheese Burger', price: 9.5, image: 'https://picsum.photos/seed/b2/300' },
      ],
    },
    {
      id: 'r2',
      name: 'Pizza Palace',
      image: 'https://picsum.photos/seed/pizza/400',
      categories: ['Pizza', 'Italian'],
      menu: [
        { id: 'p3', name: 'Margherita', price: 12, image: 'https://picsum.photos/seed/p1/300' },
        { id: 'p4', name: 'Pepperoni', price: 13.5, image: 'https://picsum.photos/seed/p2/300' },
      ],
    },
  ],
};

const restaurantsSlice = createSlice({
  name: 'restaurants',
  initialState,
  reducers: {},
});

export default restaurantsSlice.reducer;



