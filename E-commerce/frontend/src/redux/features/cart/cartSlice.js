import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  selectedItem: 0,
  totalPrice: 0,
  taxRate: 0.05,
  tax: 0,
  grandTotal: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const itemId = item._id || item.id;
      const existing = state.products.find((p) => (p._id || p.id) === itemId);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.products.push({ ...item, quantity: 1 });
      }

      updateTotals(state);
    },

    updateQuantity: (state, action) => {
      const { _id, id, type } = action.payload;
      const itemId = _id || id;

      const product = state.products.find((p) => (p._id || p.id) === itemId);

      if (product) {
        if (type === "increment") {
          product.quantity += 1;
        } else if (type === "decrement" && product.quantity > 1) {
          product.quantity -= 1;
        }
      }

      updateTotals(state);
    },

    removeFromCart: (state, action) => {
      const itemId = action.payload._id || action.payload.id;
      state.products = state.products.filter(
        (product) => (product._id || product.id) !== itemId
      );

      // updateTotals(state);
    },

    clearCart: (state) => {
      state.products = [];
      state.selectedItem = 0;
      state.totalPrice = 0;
      state.tax = 0;
      state.grandTotal = 0;
      // updateTotals(state);
    },
  },
});

// ✅ Utility to update cart totals
const updateTotals = (state) => {
  state.selectedItem = state.products.reduce(
    (total, product) => total + product.quantity,
    0
  );
  state.totalPrice = state.products.reduce(
    (total, product) => total + product.quantity * product.price,
    0
  );
  state.tax = state.totalPrice * state.taxRate;
  state.grandTotal = state.totalPrice + state.tax;
};

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
