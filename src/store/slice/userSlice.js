import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../axiosInstance";
import { notification } from "antd";

// Fetch users
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (params, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/users", { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err);
    }
  }
);

// Update user role
export const changeUserRole = createAsyncThunk(
  "users/changeUserRole",
  async ({ userId, role }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put("/users/role", { userId, role });
      notification.success({
        message: "Role Updated",
        description: `User role updated to ${role}`,
      });
      return res.data;
    } catch (err) {
      notification.error({
        message: "Update Failed",
        description: err.response?.data?.error || "Something went wrong",
      });
      return rejectWithValue(err.response?.data || err);
    }
  }
);

const userSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(changeUserRole.fulfilled, (state, action) => {
        const { userId, role } = action.payload;
        const user = state.list.find(u => u.id === userId);
        if (user) user.role = role;
      });
  },
});

export default userSlice.reducer;
