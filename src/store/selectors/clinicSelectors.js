export const selectAllClinics = (state) => state.clinic.clinics;
export const selectClinicLoading = (state) => state.clinic.loading;
export const selectClinicError = (state) => state.clinic.error;

// Example selector to get clinic by ID
export const selectClinicById = (state, clinicId) =>
  state.clinic.clinics.find(clinic => clinic.clinicId === clinicId);

// Example selector to get clinics by country
export const selectClinicsByCountry = (state, countryId) =>
  state.clinic.clinics.filter(clinic => clinic.clinicCountry === countryId);