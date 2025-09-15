import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signInSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    signOut: state => {
      state.user = null;
      state.token = null;
    },
    signUpSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
  },
});

export const { signInSuccess, signOut, signUpSuccess } = authSlice.actions;
export default authSlice.reducer;



