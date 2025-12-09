"use client";

import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import type { Order } from "@/types";
import * as orderService from "@/utils/services/orderService";
import {
  FETCH_ORDERS,
  CREATE_ORDER,
  UPDATE_ORDER,
  DELETE_ORDER,
} from "@/constants/actionTypes";

// ============================================================================
// Types
// ============================================================================

interface OrdersState {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
}

// ============================================================================
// Initial State
// ============================================================================

const initialState: OrdersState = {
  orders: [],
  isLoading: false,
  error: null,
};

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchOrders = createAsyncThunk(
  FETCH_ORDERS,
  () => orderService.getOrders()
);

export const createOrder = createAsyncThunk(
  CREATE_ORDER,
  (data: Partial<Order>) => orderService.createOrder(data)
);

export const updateOrder = createAsyncThunk(
  UPDATE_ORDER,
  ({ id, data }: { id: string; data: Partial<Order> }) =>
    orderService.updateOrder(id, data)
);

export const deleteOrder = createAsyncThunk(
  DELETE_ORDER,
  async (id: string) => {
    await orderService.deleteOrder(id);
    return id;
  }
);

// ============================================================================
// Slice
// ============================================================================

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch Orders
    builder.addCase(fetchOrders.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    builder.addCase(fetchOrders.fulfilled, (state, action: PayloadAction<Order[]>) => {
      state.isLoading = false;
      state.orders = action.payload;
    });

    builder.addCase(fetchOrders.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message ?? "Failed to fetch orders";
    });

    // Create Order
    builder.addCase(createOrder.fulfilled, (state, action: PayloadAction<Order>) => {
      state.orders.push(action.payload);
    });

    // Update Order
    builder.addCase(updateOrder.fulfilled, (state, action: PayloadAction<Order | null>) => {
      if (!action.payload) return;

      const index = state.orders.findIndex((o) => o.id === action.payload?.id);
      if (index !== -1) {
        state.orders[index] = action.payload;
      }
    });

    // Delete Order
    builder.addCase(deleteOrder.fulfilled, (state, action: PayloadAction<string>) => {
      state.orders = state.orders.filter((o) => o.id !== action.payload);
    });
  },
});

export default ordersSlice.reducer;

