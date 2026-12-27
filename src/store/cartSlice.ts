import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, CartItemUpdate } from "@/types/cart";

interface CartState {
  items: CartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // The one place the stock cap is enforced; null maxQuantity = no cap.
    addItem(state, action: PayloadAction<Omit<CartItem, "quantity"> & { quantity?: number }>) {
      const requested = action.payload.quantity ?? 1;
      const max = action.payload.maxQuantity;
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        const combined = existing.quantity + requested;
        existing.quantity = max != null ? Math.min(combined, max) : combined;
      } else {
        const quantity = max != null ? Math.min(requested, max) : requested;
        state.items.push({ ...action.payload, quantity });
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    updateQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      if (action.payload.quantity <= 0) {
        state.items = state.items.filter((i) => i.id !== action.payload.id);
        return;
      }
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity = item.maxQuantity != null
          ? Math.min(action.payload.quantity, item.maxQuantity)
          : action.payload.quantity;
      }
    },
    // Drops lines no longer for sale or out of stock; re-caps the rest.
    syncItems(state, action: PayloadAction<CartItemUpdate[]>) {
      const latest = new Map(action.payload.map((u) => [u.id, u]));
      state.items = state.items.flatMap((item) => {
        const update = latest.get(item.id);
        if (!update || update.maxQuantity === 0) return [];
        const max = update.maxQuantity;
        const quantity = max != null ? Math.min(item.quantity, max) : item.quantity;
        return [{ ...item, ...update, quantity }];
      });
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, syncItems, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
