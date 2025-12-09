"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Order, Customer } from "@/types";

interface OrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order?: Order | null;
  customers: Customer[];
  onSubmit: (data: Partial<Order>) => Promise<void>;
  mode: "create" | "edit" | "view";
}

export function OrderModal({
  open,
  onOpenChange,
  order,
  customers,
  onSubmit,
  mode,
}: OrderModalProps) {
  const [customerId, setCustomerId] = useState("");
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (order) {
      setCustomerId(order.customer_id);
      setProduct(order.product);
      setPrice(order.price.toString());
    } else {
      setCustomerId("");
      setProduct("");
      setPrice("");
    }
  }, [order, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "view") return;
    setIsSubmitting(true);
    try {
      await onSubmit({
        customer_id: customerId,
        product,
        price: parseFloat(price),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const title = {
    create: "Create Order",
    edit: "Edit Order",
    view: "Order Details",
  }[mode];

  const isReadOnly = mode === "view";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="customer">Customer</Label>
              <Select
                value={customerId ? String(customerId) : ""}
                onValueChange={(value) => setCustomerId(value)}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a customer" />
                </SelectTrigger>
                <SelectContent>
                  {customers.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="product">Product</Label>
              <Input
                id="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                disabled={isReadOnly}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                disabled={isReadOnly}
                required
              />
            </div>
          </div>
          <DialogFooter>
            {!isReadOnly && (
              <Button type="submit">
                {mode === "create" ? "Create" : "Update"}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
