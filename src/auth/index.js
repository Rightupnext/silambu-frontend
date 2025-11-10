import { jwtDecode } from "jwt-decode";
import { encrypt, decrypt } from "../utils/Crypto"; // AES helpers

const TOKEN_KEY = "silambarasan-token";
const USER_KEY = "silambarasan-user";
const isEncryptionEnabled = import.meta.env.VITE_ENCRYPT === "true";

export const token = {
  // 🔐 Save token + encrypted user data (if available)
  set: (value, user = null) => {
    localStorage.setItem(TOKEN_KEY, value);

    if (user) {
      const userData = isEncryptionEnabled ? encrypt(user) : JSON.stringify(user);
      localStorage.setItem(USER_KEY, userData);
    }
  },

  // 🔓 Get token safely (remove if expired)
  get: () => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (!storedToken) return null;

    try {
      const decoded = jwtDecode(storedToken);
      const currentTime = Date.now() / 1000;

      if (decoded.exp && decoded.exp < currentTime) {
        token.remove();
        return null;
      }

      return storedToken;
    } catch {
      token.remove();
      return null;
    }
  },

  // 🗑️ Clear all stored data
  remove: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  // ✅ Check if token is valid
  isValid: () => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (!storedToken) return false;

    try {
      const decoded = jwtDecode(storedToken);
      const currentTime = Date.now() / 1000;

      if (decoded.exp && decoded.exp < currentTime) {
        token.remove();
        return false;
      }

      return true;
    } catch {
      token.remove();
      return false;
    }
  },

  // 👤 Get user (check expiry → then decrypt user)
  getUser: () => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);
    if (!storedToken || !storedUser) return null;

    try {
      const decoded = jwtDecode(storedToken);
      const currentTime = Date.now() / 1000;

      // ❌ Token expired → remove everything
      if (decoded.exp && decoded.exp < currentTime) {
        token.remove();
        return null;
      }

      // ✅ Token valid → get user data (decrypt if needed)
      const user = isEncryptionEnabled ? decrypt(storedUser) : JSON.parse(storedUser);
      return user;
    } catch {
      token.remove();
      return null;
    }
  },
};
