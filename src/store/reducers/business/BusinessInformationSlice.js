import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  businessInformation: {
    paternal_lastname: "",
    maternal_lastname: "",
    user_name: "",
    telephone_number: "",
    business_name: "",
    id_membership_type: 0,
    membership_name: "",
    client_notifications: null,
    business_notifications: null,
  },
  businesLocations: [],
};

export const BusinessInformationSlice = createSlice({
  name: "business",
  initialState,
  reducers: {
    setBusinessCompleteInformation(state, { payload }) {
      state.businessInformation = payload;
    },
    setBusinessLocationsInformation(state, { payload }) {
      state.businesLocations = payload;
    },
    resetBusinessLocationsInformation(state) {
      state.businesLocations = [];
    },
    resetBusinessInformation(state) {
      state.businessInformation = {};
    },
    setClientsNotification(state, { payload }) {
      state.businessInformation.client_notifications = payload;
    },
    setBusinessNotification(state, { payload }) {
      state.businessInformation.business_notifications = payload;
    },
  },
});

export const {
  setBusinessCompleteInformation,
  setBusinessLocationsInformation,
  resetBusinessLocationsInformation,
  resetBusinessInformation,
  setClientsNotification,
  setBusinessNotification,
} = BusinessInformationSlice.actions;

export default BusinessInformationSlice.reducer;

//selectors
export const selectBusinessInformation = (state) =>
  state.business ? state.business.businessInformation : [];
export const selectBusinessLocations = (state) =>
  state.business ? state.business.businesLocations : [];
export const verifyIftheUserAlreadyHasBusinessInfo = (state) =>
  state.business.businessInformation &&
  (state.business.businessInformation.user_name !== "" ||
    state.business.businessInformation.paternal_lastname !== "" ||
    state.business.businessInformation.maternal_lastname !== "" ||
    state.business.businessInformation.business_name !== "")
    ? true
    : false;
