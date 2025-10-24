// src/features/cart/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const loadCartFromLocalStorage = () => {
  try {
    const serializedCart = localStorage.getItem('paradiseNurseryCart');
    return serializedCart ? JSON.parse(serializedCart) : [];
  } catch (e) {
    console.warn("Could not load cart from local storage", e);
    return [];
  }
};

const saveCartToLocalStorage = (cart) => {
  try {
    const serializedCart = JSON.stringify(cart);
    localStorage.setItem('paradiseNurseryCart', serializedCart);
  } catch (e) {
    console.warn("Could not save cart to local storage", e);
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: loadCartFromLocalStorage(),
  reducers: {
    addItem: (state, action) => {
      const { id, name, price, image } = action.payload;
      const existingItem = state.find(item => item.id === id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.push({ id, name, price, image, quantity: 1 });
      }
      saveCartToLocalStorage(state);
    },
    removeItem: (state, action) => {
      const idToRemove = action.payload;
      const newState = state.filter(item => item.id !== idToRemove);
      saveCartToLocalStorage(newState);
      return newState;
    },
    updateQuantity: (state, action) => {
      const { id, change } = action.payload;
      const itemToUpdate = state.find(item => item.id === id);
      if (itemToUpdate) {
        itemToUpdate.quantity += change;
        if (itemToUpdate.quantity <= 0) {
          const newState = state.filter(item => item.id !== id);
          saveCartToLocalStorage(newState);
          return newState;
        }
      }
      saveCartToLocalStorage(state);
    },
    clearCart: (state) => {
      saveCartToLocalStorage([]);
      return [];
    }
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;