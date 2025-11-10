import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { notification } from "antd";
import CryptoJS from "crypto-js";

// 🔐 Config
const SECRET_KEY = import.meta.env.VITE_SECRET_KEY;
const isEncryptionEnabled = import.meta.env.VITE_ENCRYPT === "true";

// 🔐 Encryption / Decryption Helpers
const encrypt = (data) => {
  if (!isEncryptionEnabled) return JSON.stringify(data);
  return CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
};

const decrypt = (ciphertext) => {
  try {
    if (!isEncryptionEnabled) return JSON.parse(ciphertext);
    const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decrypted);
  } catch {
    console.warn("🧹 Decryption failed, clearing old cart...");
    localStorage.removeItem("cartItems");
    return [];
  }
};

// 🛒 Load stored cart
let savedCart = [];
try {
  const stored = localStorage.getItem("cartItems");
  if (stored) savedCart = decrypt(stored);
} catch {
  savedCart = [];
}

const initialState = {
  items:
    savedCart?.map((item) => ({
      ...item,
      quantity: Number(item.quantity) || 1,
    })) || [],
  quantityError: {},
};

// ✅ Thunks
export const addToCartThunk = createAsyncThunk(
  "cart/addToCartThunk",
  async (
    { product, selectedColor, selectedSize, quantity = 1, discountedPrice },
    { dispatch }
  ) => {
    if (!selectedColor || !selectedSize) {
      notification.error({
        message: "Selection required",
        description: "Please select both color and size before adding to cart.",
      });
      throw new Error("Color and size selection required");
    }

    dispatch(
      addToCart({ product, selectedColor, selectedSize, quantity, discountedPrice })
    );

    notification.success({
      message: "Added to cart",
      description: `${product.product_name} (${selectedColor}, ${selectedSize}) added to cart.`,
    });
  }
);

export const removeFromCartThunk = createAsyncThunk(
  "cart/removeFromCartThunk",
  async (index, { dispatch, getState }) => {
    const removedItem = getState().cart.items[index];
    if (removedItem) {
      dispatch(removeFromCart(index));
      notification.warning({
        message: "Item Removed",
        description: `${removedItem.product_name} (${removedItem.selectedColor}, ${removedItem.selectedSize}) removed from cart.`,
      });
    }
  }
);

// 🧩 Slice
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const { product, selectedColor, selectedSize, quantity = 1, discountedPrice } =
        action.payload;

      const variant = product.variants?.find(
        (v) => v.color === selectedColor && v.size.includes(selectedSize)
      );
      const availableQty = variant?.quantity ?? 0;

      const existingIndex = state.items.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

      const currentQty = existingIndex !== -1 ? state.items[existingIndex].quantity : 0;

      if (currentQty + quantity > availableQty) {
        notification.error({
          message: "Stock limit reached",
          description: `Only ${availableQty} items available for ${product.product_name} (${selectedColor}, ${selectedSize}).`,
        });
        return;
      }

      if (existingIndex !== -1) {
        state.items[existingIndex].quantity += quantity;
      } else {
        state.items.push({
          id: product.id,
          product_name: product.product_name,
          price: product.price,
          image: product.images,
          product_code: product.product_code,
          discount: product.discount,
          selectedColor,
          selectedSize,
          quantity,
          discountedPrice,
          availableQty,
        });
      }

      localStorage.setItem("cartItems", encrypt(state.items));
    },

    updateQuantity(state, action) {
      const { index, delta } = action.payload;
      const item = state.items[index];
      if (!item) return;

      let newQty = item.quantity + delta;
      let errorMessage = null;

      if (newQty > item.availableQty) {
        newQty = item.availableQty;
        errorMessage = `Only ${item.availableQty} items available for ${item.product_name} (${item.selectedSize}).`;
        notification.error({ message: "Stock limit reached", description: errorMessage });
      } else if (newQty < 1) {
        newQty = 1;
      }

      item.quantity = newQty;
      if (errorMessage) state.quantityError[index] = errorMessage;
      else delete state.quantityError[index];

      localStorage.setItem("cartItems", encrypt(state.items));
    },

    removeFromCart(state, action) {
      state.items.splice(action.payload, 1);
      delete state.quantityError[action.payload];
      localStorage.setItem("cartItems", encrypt(state.items));
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
