"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomerTable } from "@/features/customer/customer-table";
import { OrderTable } from "@/features/order/order-table";
import { useCustomers } from "@/hooks/useCustomers";
import { useOrders } from "@/hooks/useOrders";

export default function Home() {
  const {
    customers,
    isLoading: isLoadingCustomers,
    createCustomer,
    updateCustomer,
    deleteCustomer,
  } = useCustomers();

  const {
    orders,
    isLoading: isLoadingOrders,
    createOrder,
    updateOrder,
    deleteOrder,
  } = useOrders();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="container mx-auto py-10 px-4">
        <h1 className="mb-8 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Dashboard
        </h1>

        <Tabs defaultValue="customers" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
          </TabsList>

          <TabsContent value="customers">
            <CustomerTable
              customers={customers}
              isLoading={isLoadingCustomers}
              onCreateCustomer={createCustomer}
              onUpdateCustomer={updateCustomer}
              onDeleteCustomer={deleteCustomer}
            />
          </TabsContent>

          <TabsContent value="orders">
            <OrderTable
              orders={orders}
              customers={customers}
              isLoading={isLoadingOrders}
              onCreateOrder={createOrder}
              onUpdateOrder={updateOrder}
              onDeleteOrder={deleteOrder}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
