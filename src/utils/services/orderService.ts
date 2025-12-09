import { AxiosError } from "axios";
import { apiClient } from "@/utils/apiClient";
import type { Order } from "@/types";

function handleError(error: unknown, defaultMessage: string): never {
  if (error instanceof AxiosError) {
    const message = error.response?.data?.error ?? error.message ?? defaultMessage;
    throw new Error(message);
  }
  throw new Error(defaultMessage);
}

export async function getOrders(): Promise<Order[]> {
  try {
    const { data } = await apiClient.get("/orders");
    return data;
  } catch (error) {
    handleError(error, "Failed to fetch orders");
  }
}

export async function getOrder(id: string): Promise<Order | null> {
  try {
    const { data } = await apiClient.get(`/orders/${id}`);
    return data;
  } catch (error) {
    handleError(error, "Failed to fetch order");
  }
}

export async function createOrder(input: Partial<Order>): Promise<Order> {
  try {
    const { data } = await apiClient.post("/orders", input);
    return data;
  } catch (error) {
    handleError(error, "Failed to create order");
  }
}

export async function updateOrder(id: string, input: Partial<Order>): Promise<Order | null> {
  try {
    const { data } = await apiClient.put(`/orders/${id}`, input);
    return data;
  } catch (error) {
    handleError(error, "Failed to update order");
  }
}

export async function deleteOrder(id: string): Promise<boolean> {
  try {
    await apiClient.delete(`/orders/${id}`);
    return true;
  } catch (error) {
    handleError(error, "Failed to delete order");
  }
}

