import { AxiosError } from "axios";
import { apiClient } from "@/utils/apiClient";
import type { Customer } from "@/types";

function handleError(error: unknown, defaultMessage: string): never {
  if (error instanceof AxiosError) {
    const message = error.response?.data?.error ?? error.message ?? defaultMessage;
    throw new Error(message);
  }
  throw new Error(defaultMessage);
}

export async function getCustomers(): Promise<Customer[]> {
  try {
    const { data } = await apiClient.get("/customers");
    return data;
  } catch (error) {
    handleError(error, "Failed to fetch customers");
  }
}

export async function getCustomer(id: string): Promise<Customer | null> {
  try {
    const { data } = await apiClient.get(`/customers/${id}`);
    return data;
  } catch (error) {
    handleError(error, "Failed to fetch customer");
  }
}

export async function createCustomer(input: Partial<Customer>): Promise<Customer> {
  try {
    const { data } = await apiClient.post("/customers", input);
    return data;
  } catch (error) {
    handleError(error, "Failed to create customer");
  }
}

export async function updateCustomer(id: string, input: Partial<Customer>): Promise<Customer | null> {
  try {
    const { data } = await apiClient.put(`/customers/${id}`, input);
    return data;
  } catch (error) {
    handleError(error, "Failed to update customer");
  }
}

export async function deleteCustomer(id: string): Promise<boolean> {
  try {
    await apiClient.delete(`/customers/${id}`);
    return true;
  } catch (error) {
    handleError(error, "Failed to delete customer");
  }
}