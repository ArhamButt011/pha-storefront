import { combineReducers, configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import checkoutReducer from "./checkoutSlice";

export const rootReducer = combineReducers({
  cart: cartReducer,
  checkout: checkoutReducer,
});

// NOTE: one store per server request, or one visitor's state leaks to another.
export function createServerStore() {
  return configureStore({ reducer: rootReducer });
}

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof createServerStore>;
export type AppDispatch = AppStore["dispatch"];
