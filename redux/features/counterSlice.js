import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const counterSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {

    addToCart: (state, action) => {

      const existingItem = state.cartItems.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    removeFromCart: (state, action) => {

      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload.id
      );
    },

    updateQuantity: (state, action) => {

      const item = state.cartItems.find(
        (item) => item.id === action.payload.id
      );

      if (item) {

        item.quantity += action.payload.change;

        if (item.quantity < 1) {
          item.quantity = 1;
        }
      }
    },

  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
} = counterSlice.actions;

export default counterSlice.reducer;