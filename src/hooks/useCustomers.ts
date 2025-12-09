"use client";

import { useCallback, useEffect } from "react";
import type { Customer } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  fetchCustomers as fetchCustomersAction,
  createCustomer as createCustomerAction,
  updateCustomer as updateCustomerAction,
  deleteCustomer as deleteCustomerAction,
} from "@/store/customersSlice";

export function useCustomers() {
  const dispatch = useAppDispatch();
  const { customers, isLoading, error } = useAppSelector((state) => state.customers);

  const fetchCustomers = useCallback(() => {
    dispatch(fetchCustomersAction());
  }, [dispatch]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const getCustomer = useCallback(
    (id: string) => customers.find((c) => c.id === id),
    [customers]
  );

  const createCustomer = useCallback(
    async (data: Partial<Customer>): Promise<Customer> => {
      const result = await dispatch(createCustomerAction(data)).unwrap();
      return result;
    },
    [dispatch]
  );

  const updateCustomer = useCallback(
    async (id: string, data: Partial<Customer>): Promise<Customer | null> => {
      const result = await dispatch(updateCustomerAction({ id, data })).unwrap();
      return result;
    },
    [dispatch]
  );

  const deleteCustomer = useCallback(
    async (id: string): Promise<boolean> => {
      await dispatch(deleteCustomerAction(id)).unwrap();
      return true;
    },
    [dispatch]
  );

  return {
    customers,
    isLoading,
    error,
    fetchCustomers,
    getCustomer,
    createCustomer,
    updateCustomer,
    deleteCustomer,
  };
}

