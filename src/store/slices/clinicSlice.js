import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk for fetching clinics
export const fetchClinics = createAsyncThunk(
  'clinic/fetchClinics',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        'https://xclinic.latlontech.com/telehealthapi/api/ClinicDomain/Clinics'
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const clinicSlice = createSlice({
  name: 'clinic',
  initialState: {
    clinics: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClinics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClinics.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.isError === false) {
          state.clinics = action.payload.responseMessage;
        } else {
          state.error = action.payload.responseMessage || 'Failed to fetch clinics';
        }
      })
      .addCase(fetchClinics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Network error occurred';
      });
  },
});

export const { clearError } = clinicSlice.actions;
export default clinicSlice.reducer;