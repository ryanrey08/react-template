"use client";

import { useCallback, useEffect } from "react";
import type { Order } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  fetchOrders as fetchOrdersAction,
  createOrder as createOrderAction,
  updateOrder as updateOrderAction,
  deleteOrder as deleteOrderAction,
} from "@/store/ordersSlice";

export function useOrders() {
  const dispatch = useAppDispatch();
  const { orders, isLoading, error } = useAppSelector((state) => state.orders);

  const fetchOrders = useCallback(() => {
    dispatch(fetchOrdersAction());
  }, [dispatch]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const getOrder = useCallback(
    (id: string) => orders.find((o) => o.id === id),
    [orders]
  );

  const createOrder = useCallback(
    async (data: Partial<Order>): Promise<Order> => {
      const result = await dispatch(createOrderAction(data)).unwrap();
      return result;
    },
    [dispatch]
  );

  const updateOrder = useCallback(
    async (id: string, data: Partial<Order>): Promise<Order | null> => {
      const result = await dispatch(updateOrderAction({ id, data })).unwrap();
      return result;
    },
    [dispatch]
  );

  const deleteOrder = useCallback(
    async (id: string): Promise<boolean> => {
      await dispatch(deleteOrderAction(id)).unwrap();
      return true;
    },
    [dispatch]
  );

  return {
    orders,
    isLoading,
    error,
    fetchOrders,
    getOrder,
    createOrder,
    updateOrder,
    deleteOrder,
  };
}

