import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../axiosInstance";
import { notification } from "antd";

// ✅ 1. Fetch current gift threshold
export const fetchGiftThreshold = createAsyncThunk(
  "gift/fetchGiftThreshold",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/gift");
      return res.data;
    } catch (err) {
      return rejectWithValue(err?.response?.data || err);
    }
  }
);

// ✅ 2. Create or update gift threshold
export const createOrUpdateGiftThreshold = createAsyncThunk(
  "gift/createOrUpdateGiftThreshold",
  async (formData, { rejectWithValue, dispatch }) => {
    try {
      const res = await axiosInstance.post("/gift", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      notification.success({
        message: "Success",
        description: res?.data?.message || "Gift threshold saved successfully!",
      });

      dispatch(fetchGiftThreshold()); // Refresh gift threshold after save
      return res.data;
    } catch (err) {
      const errorData = err?.response?.data;

      notification.error({
        message: errorData?.error || "Saving gift threshold failed",
        description: errorData?.message || "Something went wrong. Try again.",
      });

      return rejectWithValue(errorData || err);
    }
  }
);

// ✅ 3. Check single user’s gift threshold progress
export const checkUserGiftThreshold = createAsyncThunk(
  "gift/checkUserGiftThreshold",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/gift/check/${userId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err?.response?.data || err);
    }
  }
);

// ✅ 4. Get all users’ gift progress
export const getAllUsersGiftProgress = createAsyncThunk(
  "gift/getAllUsersGiftProgress",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/gift/progress");
      return res.data;
    } catch (err) {
      return rejectWithValue(err?.response?.data || err);
    }
  }
);

const giftSlice = createSlice({
  name: "gift",
  initialState: {
    current: null,       // thresholds
    userProgress: null,  // single user gift check
    allProgress: [],     // all users
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // --- Fetch thresholds
      .addCase(fetchGiftThreshold.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGiftThreshold.fulfilled, (state, action) => {
        state.current = action.payload;
        state.loading = false;
      })
      .addCase(fetchGiftThreshold.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error;
      })

      // --- Create / Update threshold
      .addCase(createOrUpdateGiftThreshold.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrUpdateGiftThreshold.fulfilled, (state, action) => {
        state.current = action.payload;
        state.loading = false;
      })
      .addCase(createOrUpdateGiftThreshold.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error;
      })

      // --- Check single user progress
      .addCase(checkUserGiftThreshold.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkUserGiftThreshold.fulfilled, (state, action) => {
        state.userProgress = action.payload;
        state.loading = false;
      })
      .addCase(checkUserGiftThreshold.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error;
      })

      // --- Get all users progress
      .addCase(getAllUsersGiftProgress.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllUsersGiftProgress.fulfilled, (state, action) => {
        state.allProgress = action.payload?.users || [];
        state.loading = false;
      })
      .addCase(getAllUsersGiftProgress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error;
      });
  },
});

export default giftSlice.reducer;
