import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  address: null,
  paymentInfo: null,
  paymentMethod: null,
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    saveAddress: (state, action) => {
      state.address = action.payload;
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
    },
    savePaymentInfo: (state, action) => {
      state.paymentInfo = action.payload;
    },
    clearCheckout: (state) => {
      state.address = null;
      state.paymentInfo = null;
    },
  },
});

export const { saveAddress, savePaymentMethod, savePaymentInfo, clearCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
