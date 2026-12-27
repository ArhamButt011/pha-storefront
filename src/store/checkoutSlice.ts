import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Never persisted and never holds a Stripe client_secret.
export interface CheckoutState {
  orderId: string | null;
  guestToken: string | null;
  orderNumber: string | null;
  step: "shipping" | "payment" | "confirmation";
}

const initialState: CheckoutState = {
  orderId: null,
  guestToken: null,
  orderNumber: null,
  step: "shipping",
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setOrder(
      state,
      action: PayloadAction<{ orderId: string; guestToken: string; orderNumber: string }>,
    ) {
      state.orderId = action.payload.orderId;
      state.guestToken = action.payload.guestToken;
      state.orderNumber = action.payload.orderNumber;
      state.step = "payment";
    },
    resetCheckout() {
      return initialState;
    },
  },
});

export const { setOrder, resetCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
