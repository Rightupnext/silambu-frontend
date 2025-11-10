import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../axiosInstance";
import { token } from "../../auth/index";
import { decrypt } from "../../utils/Crypto";
import { notification } from "antd";

// ==================== CONFIG ==================== //
const USER_KEY = "silambarasan-user";
const isEncryptionEnabled = import.meta.env.VITE_ENCRYPT === "true";

// ==================== INITIAL USER LOAD ==================== //
let initialUser = null;
const storedUser = localStorage.getItem(USER_KEY);
if (storedUser) {
  try {
    // 🔐 Decrypt user if encryption is enabled
    initialUser = isEncryptionEnabled
      ? decrypt(storedUser)
      : JSON.parse(storedUser);
  } catch (err) {
    console.error("Failed to parse stored user:", err);
    initialUser = null;
    localStorage.removeItem(USER_KEY);
  }
}

// ==================== ASYNC THUNKS ==================== //

// 🔑 LOGIN
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/auth/login", credentials);

      if (res.data.token) {
        // Save token & encrypted user
        token.set(res.data.token, res.data.user);

        notification.success({
          message: "Login Successful",
          description: `Welcome, ${res.data.user?.username || "User"}`,
        });
      }

      return res.data;
    } catch (err) {
      notification.error({
        message: "Login Failed",
        description: err?.response?.data?.message || "Something went wrong",
      });
      return rejectWithValue(err.response?.data || err);
    }
  }
);

// 📝 REGISTER
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/auth/register", userData);

      notification.success({
        message: "Registration Successful",
        description: "You can now login with your credentials.",
      });

      return res;
    } catch (err) {
      notification.error({
        message: "Registration Failed",
        description: err?.response?.data?.message || "Something went wrong",
      });
      return rejectWithValue(err.response?.data || err);
    }
  }
);

// ==================== INITIAL STATE ==================== //
const initialState = {
  user: initialUser,
  loading: false,
  error: null,
  isAuthenticated: !!token.get(),
};

// ==================== SLICE ==================== //
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      token.remove();
      localStorage.removeItem(USER_KEY);
      state.user = null;
      state.isAuthenticated = false;

      notification.info({
        message: "Logged Out",
        description: "You have been logged out successfully.",
      });
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN FLOW
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })

      // REGISTER FLOW
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      });
  },
});

// ==================== EXPORT ==================== //
export const { logout } = authSlice.actions;
export default authSlice.reducer;
