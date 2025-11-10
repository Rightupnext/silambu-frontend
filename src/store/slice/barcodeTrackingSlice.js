import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../axiosInstance";
import { notification } from "antd";

// 1. Fetch barcode tracking info by product_code
export const fetchBarcodeTracking = createAsyncThunk(
  "barcodeTracking/fetch",
  async (product_code, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/barcode/track/${product_code}`);
      return res.data;
    } catch (err) {
      notification.error({
        message: "Fetch Failed",
        description: err?.response?.data?.error || "Unable to fetch barcode info",
      });
      return rejectWithValue(err?.response?.data || err);
    }
  }
);

// Slice
const barcodeTrackingSlice = createSlice({
  name: "barcodeTracking",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearBarcodeData: (state) => {
      state.data = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Barcode
      .addCase(fetchBarcodeTracking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBarcodeTracking.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchBarcodeTracking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch barcode info";
      });
  },
});

export const { clearBarcodeData } = barcodeTrackingSlice.actions;
export default barcodeTrackingSlice.reducer;
