import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../axiosInstance";
import { notification } from "antd";

// 1. Fetch all delivery partners
export const fetchDeliveryPartners = createAsyncThunk(
  "deliveryPartner/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/delivery-partners");
      return res.data;
    } catch (err) {
      return rejectWithValue(err?.response?.data || err);
    }
  }
);

// 2. Add new delivery partner
export const addDeliveryPartner = createAsyncThunk(
  "deliveryPartner/add",
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const res = await axiosInstance.post("/delivery-partners", data);
      notification.success({ message: "Delivery Partner added successfully" });
      dispatch(fetchDeliveryPartners());
      return res;
    } catch (err) {
      notification.error({
        message: "Add failed",
        description: err?.response?.data?.message,
      });
      return rejectWithValue(err?.response?.data || err);
    }
  }
);

// 3. Update delivery partner
export const updateDeliveryPartner = createAsyncThunk(
  "deliveryPartner/update",
  async ({ id, data }, { rejectWithValue, dispatch }) => {
    try {
      const res = await axiosInstance.put(`/delivery-partners/${id}`, data);
      notification.success({ message: "Delivery Partner updated" });
      dispatch(fetchDeliveryPartners());
      return { id, ...data };
    } catch (err) {
      notification.error({
        message: "Update failed",
        description: err?.response?.data?.message,
      });
      return rejectWithValue(err?.response?.data || err);
    }
  }
);

// 4. Delete delivery partner
export const deleteDeliveryPartner = createAsyncThunk(
  "deliveryPartner/delete",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      await axiosInstance.delete(`/delivery-partners/${id}`);
      notification.success({ message: "Delivery Partner deleted" });
      dispatch(fetchDeliveryPartners());
      return id;
    } catch (err) {
      notification.error({
        message: "Delete failed",
        description: err?.response?.data?.message,
      });
      return rejectWithValue(err?.response?.data || err);
    }
  }
);
// 5. Add products to delivery partner (by partnerId)
export const addProductsToPartner = createAsyncThunk(
  "deliveryPartner/addProductsToPartner",
  async ({ partnerId, payload }, { rejectWithValue, dispatch }) => {
    try {
      const res = await axiosInstance.post(
        `/delivery-partners/add-product-d-partner-wise/${partnerId}`,
        { payload }
      );
      notification.success({ message: "Products assigned to partner" });

      // refresh list after update
      dispatch(fetchDeliveryPartners());
      return res.data;
    } catch (err) {
      notification.error({
        message: "Assign failed",
        description: err?.response?.data?.message,
      });
      return rejectWithValue(err?.response?.data || err);
    }
  }
);

// Slice
const deliveryPartnerSlice = createSlice({
  name: "deliveryPartner",
  initialState: {
    deliveryPartners: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchDeliveryPartners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDeliveryPartners.fulfilled, (state, action) => {
        state.loading = false;
        state.deliveryPartners = action.payload;
      })
      .addCase(fetchDeliveryPartners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load delivery partners";
      })

      // Add
      .addCase(addDeliveryPartner.fulfilled, (state, action) => {
        state.deliveryPartners.push(action.payload);
      })

      // Update
      .addCase(updateDeliveryPartner.fulfilled, (state, action) => {
        const index = state.deliveryPartners.findIndex(
          (d) => d.id === action.payload.id
        );
        if (index !== -1) {
          state.deliveryPartners[index] = {
            ...state.deliveryPartners[index],
            ...action.payload,
          };
        }
      })

      // Delete
      .addCase(deleteDeliveryPartner.fulfilled, (state, action) => {
        state.deliveryPartners = state.deliveryPartners.filter(
          (d) => d.id !== action.payload
        );
      })
      // Add products to partner
      .addCase(addProductsToPartner.fulfilled, (state, action) => {
        const { partnerId, products } = action.payload;

        // Find the partner in the current state
        const partner = state.deliveryPartners.find(p => p.id === partnerId);

        if (partner) {
          // If partner already has products, merge them
          if (Array.isArray(partner.products)) {
            partner.products = [...partner.products, ...products];
          } else {
            // If no products yet, just assign
            partner.products = products;
          }
        }
      })

  },
});

export default deliveryPartnerSlice.reducer;
