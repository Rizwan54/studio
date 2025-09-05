"use client";

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { orderHistory, Order } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
import { format } from 'date-fns';

const OrderDetailsModal = ({ order }: { order: Order }) => (
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="ghost" size="icon">
        <Eye className="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Order Details</DialogTitle>
      </DialogHeader>
      <div>
        <div className="mb-4">
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Customer:</strong> {order.customerName}</p>
          <p><strong>Date:</strong> {format(new Date(order.date), 'MMMM dd, yyyy')}</p>
          <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell className="text-right">{item.quantity}</TableCell>
                <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </DialogContent>
  </Dialog>
);


const OrderTable = ({ orders }: { orders: Order[] }) => (
  <CardContent>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Total</TableHead>
          <TableHead><span className="sr-only">Details</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">{order.id}</TableCell>
            <TableCell>{format(new Date(order.date), 'dd/MM/yyyy')}</TableCell>
            <TableCell>${order.total.toFixed(2)}</TableCell>
             <TableCell>
              <OrderDetailsModal order={order} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </CardContent>
);

export default function OrdersPage() {
  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Order History</h1>
        <p className="text-muted-foreground">
          Review past transactions.
        </p>
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
          <CardDescription>
            A log of all completed and past orders.
          </CardDescription>
        </CardHeader>
        <OrderTable orders={orderHistory} />
      </Card>
    </div>
  );
}
