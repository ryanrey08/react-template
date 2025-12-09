"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { OrderModal } from "./order-modal";
import type { Order, Customer } from "@/types";

interface OrderTableProps {
  orders: Order[];
  customers: Customer[];
  isLoading?: boolean;
  onCreateOrder: (data: Partial<Order>) => Promise<Order>;
  onUpdateOrder: (id: string, data: Partial<Order>) => Promise<Order | null>;
  onDeleteOrder: (id: string) => Promise<boolean>;
}

export function OrderTable({
  orders,
  customers,
  isLoading,
  onCreateOrder,
  onUpdateOrder,
  onDeleteOrder,
}: OrderTableProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("create");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);

  const handleCreate = () => {
    setSelectedOrder(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const handleView = (order: Order) => {
    setSelectedOrder(order);
    setModalMode("view");
    setModalOpen(true);
  };

  const handleEdit = (order: Order) => {
    setSelectedOrder(order);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleDeleteClick = (order: Order) => {
    setOrderToDelete(order);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (orderToDelete) {
      await onDeleteOrder(orderToDelete.id);
    }
    setDeleteDialogOpen(false);
    setOrderToDelete(null);
  };

  const handleSubmit = async (data: Partial<Order>) => {
    if (modalMode === "create") {
      await onCreateOrder(data);
    } else if (modalMode === "edit" && selectedOrder) {
      await onUpdateOrder(selectedOrder.id, data);
    }
    setModalOpen(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={handleCreate}>Create Order</Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground">
                  No orders found
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">
                    {order.customer_name ?? "Unknown"}
                  </TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell>{formatPrice(order.price)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleView(order)}>
                        View
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(order)}>
                        Update
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteClick(order)}>
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <OrderModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        order={selectedOrder}
        customers={customers}
        onSubmit={handleSubmit}
        mode={modalMode}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Order</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this order for {orderToDelete?.product}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

