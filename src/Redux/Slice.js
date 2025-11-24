import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addItem(state, action) {
      const item = action.payload;
      const existing = state.find((i) => i.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.push({ ...item, quantity: 1 });
      }
    },

    removeItem(state, action) {
      return state.filter((item) => item.id !== action.payload);
    },

    increaseQty(state, action) {
      const item = state.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
    },

    decreaseQty(state, action) {
      const item = state.find((i) => i.id === action.payload);
      if (item) {
        if (item.quantity > 1) item.quantity -= 1;
        else return state.filter((i) => i.id !== action.payload);
      }
    },
  },
});

export const { addItem, removeItem, increaseQty, decreaseQty } =
  cartSlice.actions;

export default cartSlice.reducer;
