"use client";

import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import type { Customer } from "@/types";
import * as customerService from "@/utils/services/customerService";
import {
  FETCH_CUSTOMERS,
  CREATE_CUSTOMER,
  UPDATE_CUSTOMER,
  DELETE_CUSTOMER,
} from "@/constants/actionTypes";

// ============================================================================
// Types
// ============================================================================

interface CustomersState {
  customers: Customer[];
  isLoading: boolean;
  error: string | null;
}

// ============================================================================
// Initial State
// ============================================================================

const initialState: CustomersState = {
  customers: [],
  isLoading: false,
  error: null,
};

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchCustomers = createAsyncThunk(
  FETCH_CUSTOMERS,
  () => customerService.getCustomers()
);

export const createCustomer = createAsyncThunk(
  CREATE_CUSTOMER,
  (data: Partial<Customer>) => customerService.createCustomer(data)
);

export const updateCustomer = createAsyncThunk(
  UPDATE_CUSTOMER,
  ({ id, data }: { id: string; data: Partial<Customer> }) =>
    customerService.updateCustomer(id, data)
);

export const deleteCustomer = createAsyncThunk(
  DELETE_CUSTOMER,
  async (id: string) => {
    await customerService.deleteCustomer(id);
    return id;
  }
);

// ============================================================================
// Slice
// ============================================================================

const customersSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch Customers
    builder.addCase(fetchCustomers.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    builder.addCase(fetchCustomers.fulfilled, (state, action: PayloadAction<Customer[]>) => {
      state.isLoading = false;
      state.customers = action.payload;
    });

    builder.addCase(fetchCustomers.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message ?? "Failed to fetch customers";
    });

    // Create Customer
    builder.addCase(createCustomer.fulfilled, (state, action: PayloadAction<Customer>) => {
      state.customers.push(action.payload);
    });

    // Update Customer
    builder.addCase(updateCustomer.fulfilled, (state, action: PayloadAction<Customer | null>) => {
      if (!action.payload) return;

      const index = state.customers.findIndex((c) => c.id === action.payload?.id);
      if (index !== -1) {
        state.customers[index] = action.payload;
      }
    });

    // Delete Customer
    builder.addCase(deleteCustomer.fulfilled, (state, action: PayloadAction<string>) => {
      state.customers = state.customers.filter((c) => c.id !== action.payload);
    });
  },
});

export default customersSlice.reducer;

